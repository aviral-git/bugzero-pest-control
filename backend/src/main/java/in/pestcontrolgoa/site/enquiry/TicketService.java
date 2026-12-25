package in.pestcontrolgoa.site.enquiry;

import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.Clock;
import java.util.HashMap;
import java.util.HexFormat;
import java.util.Map;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.springframework.stereotype.Service;

/**
 * Spam check. The page asks for a signed ticket, the visitor's browser solves a small sum with it, and each ticket
 * works once. People see nothing. Bots that post straight to the server are stopped.
 * The signing key is new at every start, so an old ticket can never be used again after a restart.
 */
@Service
public class TicketService {

    static final int BITS = 15;
    private static final long MIN_AGE = 3, MAX_AGE = 3600; // seconds

    private final SecureRandom random = new SecureRandom();
    private final byte[] key = new byte[32];
    private final Map<String, Long> used = new HashMap<>();
    private final Clock clock;

    public TicketService(Clock clock) {
        this.clock = clock;
        random.nextBytes(key);
    }

    public String issue() {
        byte[] id = new byte[12];
        random.nextBytes(id);
        String body = clock.instant().getEpochSecond() + "." + HexFormat.of().formatHex(id);
        return body + "." + sign(body);
    }

    /** True once for each ticket that is ours, 3 seconds to 1 hour old, and solved. */
    public boolean redeem(String ticket, String answer) {
        if (ticket == null || answer == null || !answer.matches("[0-9]{1,12}")) return false;
        String[] part = ticket.split("\\.", -1);
        if (part.length != 3) return false;
        byte[] expected = sign(part[0] + "." + part[1]).getBytes(StandardCharsets.UTF_8);
        if (!MessageDigest.isEqual(expected, part[2].getBytes(StandardCharsets.UTF_8))) return false;
        long now = clock.instant().getEpochSecond();
        long age = now - Long.parseLong(part[0]);
        if (age < MIN_AGE || age > MAX_AGE || !solved(ticket, answer)) return false;
        synchronized (used) {
            used.values().removeIf(at -> at < now - MAX_AGE);
            return used.putIfAbsent(ticket, now) == null;
        }
    }

    static boolean solved(String ticket, String answer) {
        try {
            byte[] h = MessageDigest.getInstance("SHA-256").digest((ticket + ":" + answer).getBytes(StandardCharsets.UTF_8));
            int head = (h[0] & 255) << 24 | (h[1] & 255) << 16 | (h[2] & 255) << 8 | (h[3] & 255);
            return head >>> (32 - BITS) == 0;
        } catch (GeneralSecurityException e) {
            throw new IllegalStateException(e);
        }
    }

    private String sign(String s) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(key, "HmacSHA256"));
            return HexFormat.of().formatHex(mac.doFinal(s.getBytes(StandardCharsets.UTF_8)));
        } catch (GeneralSecurityException e) {
            throw new IllegalStateException(e);
        }
    }
}
