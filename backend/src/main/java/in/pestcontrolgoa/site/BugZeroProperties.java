package in.pestcontrolgoa.site;

import java.util.Map;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties("bugzero")
public record BugZeroProperties(boolean httpsOnly, Mail mail, Ai ai) {

    public record Mail(String from, Map<String, String> boxes) {}

    public record Ai(String key, String model, String url) {}
}
