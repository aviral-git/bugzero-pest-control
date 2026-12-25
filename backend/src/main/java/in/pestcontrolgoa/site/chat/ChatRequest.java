package in.pestcontrolgoa.site.chat;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public record ChatRequest(String q, List<Message> history, Boolean agreed) {

    @JsonIgnoreProperties(ignoreUnknown = true)
    public record Message(String role, String content) {}
}
