package in.pestcontrolgoa.site.chat;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;

import com.sun.net.httpserver.HttpServer;
import in.pestcontrolgoa.site.chat.ChatRequest.Message;
import java.io.IOException;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.List;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;

/** Talks to a stand-in for the AI service. */
@SpringBootTest
@AutoConfigureMockMvc
class ChatApiTest {

    static HttpServer server;
    static volatile String received, key;
    static volatile int status = 200;

    @DynamicPropertySource
    static void ai(DynamicPropertyRegistry r) throws IOException {
        server = HttpServer.create(new InetSocketAddress(InetAddress.getLoopbackAddress(), 0), 0);
        server.createContext("/", x -> {
            received = new String(x.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
            key = x.getRequestHeaders().getFirst("x-api-key");
            byte[] out = "{\"id\":\"m\",\"content\":[{\"type\":\"text\",\"text\":\"Namaste ₹\"}]}".getBytes(StandardCharsets.UTF_8);
            x.getResponseHeaders().add("Content-Type", "application/json");
            x.sendResponseHeaders(status, out.length);
            x.getResponseBody().write(out);
            x.close();
        });
        server.start();
        r.add("bugzero.ai.key", () -> "test-key");
        r.add("bugzero.ai.url", () -> "http://127.0.0.1:" + server.getAddress().getPort() + "/v1/messages");
    }

    @AfterAll
    static void stop() {
        server.stop(0);
    }

    @Autowired MockMvc mvc;

    private MockHttpServletResponse ask(String body, String visitor) throws Exception {
        MockHttpServletResponse r = mvc.perform(post("/api/chat").header("Origin", "http://localhost")
                .contentType("application/json").content(body).with(q -> {
                    q.setRemoteAddr(visitor);
                    return q;
                })).andReturn().getResponse();
        r.setCharacterEncoding("UTF-8");
        return r;
    }

    @Test
    void asksTheModelWithoutPersonalDetails() throws Exception {
        MockHttpServletResponse r = ask("{\"q\":\"Call me on +91 98000 00000 or a@b.com\",\"agreed\":true}", "10.0.0.1");
        assertThat(r.getStatus()).isEqualTo(200);
        assertThat(r.getContentAsString()).contains("Namaste ₹");
        assertThat(key).isEqualTo("test-key");
        assertThat(received).contains("\"max_tokens\":400", "[number]", "[email]", "COCKROACHES").doesNotContain("98000", "a@b.com");
    }

    @Test
    void needsAYes() throws Exception {
        assertThat(ask("{\"q\":\"hello\"}", "10.0.0.2").getStatus()).isEqualTo(422);
    }

    @Test
    void hidesFailuresOfTheAiService() throws Exception {
        status = 500;
        try {
            assertThat(ask("{\"q\":\"hello\",\"agreed\":true}", "10.0.0.3").getStatus()).isEqualTo(502);
        } finally {
            status = 200;
        }
    }

    @Test
    void fifteenQuestionsAnHour() throws Exception {
        for (int i = 0; i < 15; i++) assertThat(ask("{\"q\":\"hi\",\"agreed\":true}", "10.0.0.4").getStatus()).isEqualTo(200);
        assertThat(ask("{\"q\":\"hi\",\"agreed\":true}", "10.0.0.4").getStatus()).isEqualTo(429);
    }

    @Test
    void conversationTakesTurns() {
        List<Message> c = ChatController.conversation(List.of(new Message("assistant", "hello"), new Message("user", "a"),
                new Message("user", "b"), new Message("assistant", "c"), new Message("user", "d")), "e");
        assertThat(c).extracting(Message::role).containsExactly("user", "assistant", "user");
        assertThat(c).extracting(Message::content).containsExactly("a\nb", "c", "e");
    }
}
