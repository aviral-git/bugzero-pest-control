package in.pestcontrolgoa.site.enquiry;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;

import in.pestcontrolgoa.site.MovableClock;
import java.time.Duration;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Primary;
import org.springframework.mail.MailSendException;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.test.web.servlet.MockMvc;
import tools.jackson.databind.json.JsonMapper;

@SpringBootTest
@AutoConfigureMockMvc
class EnquiryApiTest {

    record Mail(String to, String replyTo, String subject, String body) {}

    static class FakeMailer implements Mailer {
        final List<Mail> sent = new ArrayList<>();
        boolean broken;

        @Override
        public void send(String to, String replyTo, String subject, String body) {
            if (broken) throw new MailSendException("down");
            sent.add(new Mail(to, replyTo, subject, body));
        }
    }

    @TestConfiguration
    static class Fakes {
        @Bean @Primary FakeMailer fakeMailer() { return new FakeMailer(); }
        @Bean @Primary MovableClock movableClock() { return new MovableClock(); }
    }

    @Autowired MockMvc mvc;
    @Autowired JsonMapper json;
    @Autowired FakeMailer mailer;
    @Autowired MovableClock clock;
    @Autowired Consent consent;

    @BeforeEach
    void reset() {
        mailer.sent.clear();
        mailer.broken = false;
        clock.advance(Duration.ofHours(2)); // every earlier limit has passed
    }

    private Map<String, Object> enquiry() throws Exception {
        String ticket = json.readTree(mvc.perform(get("/api/enquiries/ticket")).andReturn().getResponse().getContentAsString())
                .get("t").asString();
        int n = 0;
        while (!TicketService.solved(ticket, "" + n)) n++;
        clock.advance(Duration.ofSeconds(4));
        return new HashMap<>(Map.of("kind", "book", "box", "sales", "subject", "Booking request: Ants",
                "message", "Hi BugZero, 100% ants.", "phone", "+91 98000 00000", "email", "a@example.com",
                "consent", true, "version", consent.version(), "ticket", ticket, "answer", "" + n));
    }

    private MockHttpServletResponse send(Map<String, Object> body, String origin) throws Exception {
        var request = post("/api/enquiries").contentType("application/json").content(json.writeValueAsString(body));
        if (origin != null) request.header("Origin", origin);
        return mvc.perform(request).andReturn().getResponse();
    }

    private void refused(Map<String, Object> body, int status, String why) throws Exception {
        MockHttpServletResponse r = send(body, "http://localhost");
        assertThat(r.getStatus()).isEqualTo(status);
        assertThat(r.getContentAsString()).contains("\"ok\":false").contains("\"why\":\"" + why + "\"");
        assertThat(mailer.sent).isEmpty();
    }

    @Test
    void mailsTheEnquiryWithItsConsentRecord() throws Exception {
        MockHttpServletResponse r = send(enquiry(), "http://localhost");
        assertThat(r.getStatus()).isEqualTo(200);
        assertThat(mailer.sent).hasSize(1);
        Mail m = mailer.sent.getFirst();
        assertThat(m.to()).isEqualTo("sales@pestcontrolgoa.in");
        assertThat(m.replyTo()).isEqualTo("a@example.com");
        assertThat(m.subject()).isEqualTo("[Website] Booking request: Ants");
        assertThat(m.body()).startsWith("Hi BugZero, 100% ants.\n\n--\nPhone: +91 98000 00000\nEmail: a@example.com")
                .contains("CONSENT RECORD (keep this email)", consent.words("book"), "Notice version: 2026-12-24",
                        "Offers and reminders: no")
                .containsPattern("Date and time: \\d\\d \\w{3} 2026, \\d\\d:\\d\\d:\\d\\d IST");
    }

    @Test
    void ticketWorksOnce() throws Exception {
        Map<String, Object> e = enquiry();
        send(e, "http://localhost");
        mailer.sent.clear();
        refused(e, 403, "check");
    }

    @Test
    void refusesBadTickets() throws Exception {
        Map<String, Object> e = enquiry();
        e.put("ticket", e.get("ticket") + "0");
        refused(e, 403, "check");
        e = enquiry();
        e.put("answer", "x");
        refused(e, 403, "check");
        e = enquiry();
        clock.advance(Duration.ofHours(2));
        refused(e, 403, "check");
        e = enquiry();
        e.remove("ticket");
        refused(e, 403, "check");
    }

    @Test
    void needsConsentToTheCurrentWords() throws Exception {
        Map<String, Object> e = enquiry();
        e.put("consent", false);
        refused(e, 422, "consent");
        e = enquiry();
        e.put("version", "2020-01-01");
        refused(e, 422, "consent");
        e = enquiry();
        e.put("kind", "other");
        refused(e, 422, "consent");
    }

    @Test
    void checksTheFields() throws Exception {
        Map<String, Object> e = enquiry();
        e.put("phone", "12345");
        refused(e, 422, "fields");
        e = enquiry();
        e.put("message", "  ");
        refused(e, 422, "fields");
        e = enquiry();
        e.put("email", "not an email");
        refused(e, 422, "email");
        e = enquiry();
        e.put("message", "http://a.com http://b.com www.c.com");
        refused(e, 422, "links");
    }

    @Test
    void keepsLineBreaksOutOfHeaders() throws Exception {
        Map<String, Object> e = enquiry();
        e.put("subject", "Hi\r\nBcc: all@example.com");
        send(e, "http://localhost");
        assertThat(mailer.sent.getFirst().subject()).isEqualTo("[Website] Hi Bcc: all@example.com");
    }

    @Test
    void unknownBoxGoesToInfo() throws Exception {
        Map<String, Object> e = enquiry();
        e.put("box", "someone@example.com");
        send(e, "http://localhost");
        assertThat(mailer.sent.getFirst().to()).isEqualTo("info@pestcontrolgoa.in");
    }

    @Test
    void robotsAreToldNothing() throws Exception {
        Map<String, Object> e = enquiry();
        e.put("website", "spam.example");
        assertThat(send(e, "http://localhost").getStatus()).isEqualTo(200);
        assertThat(mailer.sent).isEmpty();
    }

    @Test
    void refusesOtherWebsites() throws Exception {
        assertThat(send(enquiry(), "https://evil.example").getStatus()).isEqualTo(403);
        assertThat(send(enquiry(), null).getStatus()).isEqualTo(403);
        assertThat(mailer.sent).isEmpty();
    }

    @Test
    void fiveEnquiriesInTenMinutes() throws Exception {
        for (int i = 0; i < 5; i++) assertThat(send(enquiry(), "http://localhost").getStatus()).isEqualTo(200);
        assertThat(send(enquiry(), "http://localhost").getStatus()).isEqualTo(429);
        clock.advance(Duration.ofMinutes(10));
        assertThat(send(enquiry(), "http://localhost").getStatus()).isEqualTo(200);
    }

    @Test
    void saysSoWhenTheMailFails() throws Exception {
        mailer.broken = true;
        refused(enquiry(), 500, "mail");
    }

    @Test
    void refusesBrokenAndHugePosts() throws Exception {
        assertThat(mvc.perform(post("/api/enquiries").header("Origin", "http://localhost").contentType("application/json")
                .content("{")).andReturn().getResponse().getStatus()).isEqualTo(400);
        Map<String, Object> e = enquiry();
        e.put("message", "x".repeat(40_000));
        refused(e, 413, "size");
    }
}
