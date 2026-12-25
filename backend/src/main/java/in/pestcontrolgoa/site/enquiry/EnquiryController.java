package in.pestcontrolgoa.site.enquiry;

import static in.pestcontrolgoa.site.common.ApiResult.fail;
import static in.pestcontrolgoa.site.common.Texts.cut;
import static in.pestcontrolgoa.site.common.Texts.line;

import in.pestcontrolgoa.site.BugZeroProperties;
import in.pestcontrolgoa.site.common.ApiResult;
import in.pestcontrolgoa.site.common.RateLimiter;
import in.pestcontrolgoa.site.common.RateLimiter.Limit;
import jakarta.servlet.http.HttpServletRequest;
import java.time.Clock;
import java.time.Duration;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Pattern;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.MailException;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** Sends each enquiry to the right mailbox. The website keeps no copy, as the privacy policy promises. */
@RestController
@RequestMapping("/api/enquiries")
public class EnquiryController {

    private static final Logger log = LoggerFactory.getLogger(EnquiryController.class);
    private static final Pattern LINK = Pattern.compile("https?://|www\\.|\\[url|<a\\s", Pattern.CASE_INSENSITIVE);
    private static final Pattern EMAIL =
            Pattern.compile("[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[A-Za-z0-9-]+(\\.[A-Za-z0-9-]+)+");
    private static final DateTimeFormatter WHEN =
            DateTimeFormatter.ofPattern("dd MMM yyyy, HH:mm:ss 'IST'", Locale.ENGLISH).withZone(ZoneId.of("Asia/Kolkata"));

    private final TicketService tickets;
    private final RateLimiter limiter;
    private final Consent consent;
    private final Mailer mailer;
    private final Map<String, String> boxes;
    private final Clock clock;

    public EnquiryController(TicketService tickets, RateLimiter limiter, Consent consent, Mailer mailer,
            BugZeroProperties properties, Clock clock) {
        this.tickets = tickets;
        this.limiter = limiter;
        this.consent = consent;
        this.mailer = mailer;
        this.boxes = properties.mail().boxes();
        this.clock = clock;
    }

    @GetMapping("/ticket")
    ResponseEntity<Object> ticket() {
        return ApiResult.send(200, Map.of("ok", true, "t", tickets.issue(), "bits", TicketService.BITS));
    }

    @PostMapping
    ResponseEntity<Object> send(@RequestBody EnquiryRequest in, HttpServletRequest request) {
        if (!cut(in.website(), 50).isEmpty()) return ApiResult.done(); // hidden box filled in: a robot, told nothing

        String words = consent.words(in.kind());
        if (!Boolean.TRUE.equals(in.consent()) || words == null || !consent.version().equals(in.version())) return fail(422, "consent");

        String phone = line(in.phone(), 30), email = line(in.email(), 120), text = cut(in.message(), 4000);
        if (text.isEmpty() || phone.replaceAll("[^0-9]", "").length() < 10) return fail(422, "fields");
        if (!email.isEmpty() && !EMAIL.matcher(email).matches()) return fail(422, "email");
        if (LINK.matcher(text).results().count() > 2) return fail(422, "links");
        if (!tickets.redeem(in.ticket(), in.answer())) return fail(403, "check");
        if (!limiter.allow(
                new Limit("enquiry:" + request.getRemoteAddr(), 5, Duration.ofMinutes(10)),
                new Limit("enquiry-all", 100, Duration.ofHours(1)))) return fail(429, "busy");

        String subject = line(in.subject(), 120);
        String to = boxes.getOrDefault(in.box() == null ? "" : in.box(), boxes.get("info"));
        String body = """
                %s

                --
                Phone: %s
                Email: %s

                CONSENT RECORD (keep this email)
                Agreed: yes, box ticked by the sender
                Words: %s
                Notice version: %s
                Date and time: %s
                Offers and reminders: %s
                Sent from the website form.
                """.formatted(text, phone, email.isEmpty() ? "not given" : email, words, consent.version(),
                WHEN.format(clock.instant()), Boolean.TRUE.equals(in.offers()) ? "yes, separate box ticked" : "no");
        try {
            mailer.send(to, email, "[Website] " + (subject.isEmpty() ? "Website enquiry" : subject), body);
            return ApiResult.done();
        } catch (MailException e) {
            log.error("An enquiry could not be mailed to {}: {}", to, e.getMessage()); // never the visitor's details
            return fail(500, "mail");
        }
    }
}
