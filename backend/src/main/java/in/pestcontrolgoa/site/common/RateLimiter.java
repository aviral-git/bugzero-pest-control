package in.pestcontrolgoa.site.common;

import java.nio.charset.StandardCharsets;
import java.security.SecureRandom;
import java.time.Clock;
import java.time.Duration;
import java.util.ArrayDeque;
import java.util.HashMap;
import java.util.HexFormat;
import java.util.Map;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.stereotype.Component;

/**
 * Counts how often something happened in a sliding window. Kept in memory only. Names, which can hold an
 * internet address, are stored in coded form and dropped when their window has passed, as the privacy policy says.
 */
@Component
public class RateLimiter {

    public record Limit(String name, int max, Duration window) {}

    private record Hits(ArrayDeque<Long> times, long windowMillis) {
        void expire(long now) {
            while (!times.isEmpty() && times.peekFirst() <= now - windowMillis) times.removeFirst();
        }
    }

    private final Map<String, Hits> seen = new HashMap<>();
    private final byte[] salt = new byte[32];
    private final Clock clock;

    public RateLimiter(Clock clock) {
        this.clock = clock;
        new SecureRandom().nextBytes(salt);
    }

    /** Counts one hit against every limit, or against none if any of them is full. */
    public synchronized boolean allow(Limit... limits) {
        long now = clock.millis();
        seen.values().removeIf(h -> {
            h.expire(now);
            return h.times().isEmpty();
        });
        for (Limit l : limits) {
            Hits h = seen.get(code(l.name()));
            if (h != null && h.times().size() >= l.max()) return false;
        }
        for (Limit l : limits) {
            seen.computeIfAbsent(code(l.name()), k -> new Hits(new ArrayDeque<>(), l.window().toMillis())).times().add(now);
        }
        return true;
    }

    private String code(String name) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(salt, "HmacSHA256"));
            return HexFormat.of().formatHex(mac.doFinal(name.getBytes(StandardCharsets.UTF_8)));
        } catch (java.security.GeneralSecurityException e) {
            throw new IllegalStateException(e);
        }
    }
}
