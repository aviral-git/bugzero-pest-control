package in.pestcontrolgoa.site.enquiry;

import java.io.IOException;
import java.io.InputStream;
import java.util.Map;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import tools.jackson.databind.json.JsonMapper;

/** The consent words and their version, from frontend/src/config/consent.json, the file the forms use too. */
@Component
public class Consent {

    private record Notice(String version, Map<String, String> words) {}

    private final Notice notice;

    public Consent(JsonMapper json) throws IOException {
        try (InputStream in = new ClassPathResource("consent.json").getInputStream()) {
            notice = json.readValue(in, Notice.class);
        }
    }

    public String version() {
        return notice.version();
    }

    /** The words for a form, or null if there is no such form. */
    public String words(String kind) {
        return kind == null ? null : notice.words().get(kind);
    }
}
