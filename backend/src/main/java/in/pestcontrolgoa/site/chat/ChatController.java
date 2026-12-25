package in.pestcontrolgoa.site.chat;

import static in.pestcontrolgoa.site.common.ApiResult.fail;
import static in.pestcontrolgoa.site.common.Texts.cut;

import in.pestcontrolgoa.site.chat.ChatRequest.Message;
import in.pestcontrolgoa.site.common.ApiResult;
import in.pestcontrolgoa.site.common.RateLimiter;
import in.pestcontrolgoa.site.common.RateLimiter.Limit;
import jakarta.servlet.http.HttpServletRequest;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClientException;

/** The optional AI helper of the chat. Off until BUGZERO_AI_KEY is set. Nothing is stored or logged. */
@RestController
public class ChatController {

    private static final Logger log = LoggerFactory.getLogger(ChatController.class);

    private final AiClient ai;
    private final RateLimiter limiter;

    public ChatController(AiClient ai, RateLimiter limiter) {
        this.ai = ai;
        this.limiter = limiter;
    }

    @PostMapping("/api/chat")
    ResponseEntity<Object> ask(@RequestBody ChatRequest in, HttpServletRequest request) {
        if (!ai.isOn()) return fail(503, "off");
        String question = clean(in.q(), 300);
        if (!Boolean.TRUE.equals(in.agreed()) || question.isEmpty()) return fail(422, "fields");
        if (!limiter.allow(
                new Limit("chat:" + request.getRemoteAddr(), 15, Duration.ofHours(1)),
                new Limit("chat-all", 300, Duration.ofDays(1)))) return fail(429, "busy");
        try {
            String text = cut(ai.answer(conversation(in.history(), question)), 1500);
            if (!text.isEmpty()) return ApiResult.send(200, Map.of("ok", true, "text", text));
            log.warn("The AI service sent an empty answer");
        } catch (RestClientException e) {
            log.warn("The AI service did not answer: {}", e.getClass().getSimpleName());
        }
        return fail(502, "ai");
    }

    /** The last six messages, starting with the visitor and taking turns, then the question. */
    static List<Message> conversation(List<Message> history, String question) {
        List<Message> out = new ArrayList<>();
        List<Message> h = history == null ? List.of() : history;
        for (Message m : h.subList(Math.max(0, h.size() - 6), h.size())) {
            if (m == null) continue;
            String role = "assistant".equals(m.role()) ? "assistant" : "user", text = clean(m.content(), 700);
            if (text.isEmpty() || (out.isEmpty() && role.equals("assistant"))) continue;
            if (!out.isEmpty() && out.getLast().role().equals(role)) {
                out.add(new Message(role, out.removeLast().content() + "\n" + text));
            } else {
                out.add(new Message(role, text));
            }
        }
        if (!out.isEmpty() && out.getLast().role().equals("user")) out.removeLast();
        out.add(new Message("user", question));
        return out;
    }

    /** Takes out email addresses and phone numbers before anything leaves the server. */
    static String clean(String s, int max) {
        return cut(s, max)
                .replaceAll("[\\w.+-]+@[\\w-]+\\.[\\w.]+", "[email]")
                .replaceAll("(?:\\+?\\d[\\s-]?){10,}", "[number]");
    }
}
