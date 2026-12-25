package in.pestcontrolgoa.site.common;

import in.pestcontrolgoa.site.BugZeroProperties;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.net.URI;
import java.util.Locale;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

/** One address for every page, the security headers, and a first check on everything posted to /api. */
@Component
@Order(Ordered.HIGHEST_PRECEDENCE + 10)
public class SiteFilter extends OncePerRequestFilter {

    private static final int MAX_BODY = 32 * 1024;
    private static final String CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; "
            + "img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; "
            + "form-action 'self'; frame-ancestors 'self'";

    private final boolean httpsOnly;

    public SiteFilter(BugZeroProperties properties) {
        this.httpsOnly = properties.httpsOnly();
    }

    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {
        res.setHeader("X-Content-Type-Options", "nosniff");
        res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
        res.setHeader("X-Frame-Options", "SAMEORIGIN");
        res.setHeader("Content-Security-Policy", CSP);
        res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(self)");
        if (httpsOnly) res.setHeader("Strict-Transport-Security", "max-age=15552000");

        String better = betterAddress(req);
        if (better != null) {
            res.setStatus(HttpServletResponse.SC_MOVED_PERMANENTLY);
            res.setHeader("Location", better);
            return;
        }
        if (req.getRequestURI().startsWith("/api/") && "POST".equals(req.getMethod())) {
            if (!fromThisSite(req)) {
                refuse(res, 403, "origin");
                return;
            }
            if (req.getContentLengthLong() < 0 || req.getContentLengthLong() > MAX_BODY) {
                refuse(res, 413, "size");
                return;
            }
        }
        chain.doFilter(req, res);
    }

    /** www to the plain name, /index.html to /, and http to https when that is switched on. */
    private String betterAddress(HttpServletRequest req) {
        String host = req.getServerName().toLowerCase(Locale.ROOT);
        String path = req.getRequestURI();
        boolean www = host.startsWith("www."), index = path.equals("/index.html"), upgrade = httpsOnly && !req.isSecure();
        if (!www && !index && !upgrade) return null;
        String query = req.getQueryString() == null ? "" : "?" + req.getQueryString();
        String rest = (index ? "/" : path) + query;
        if (!www && !upgrade) return rest;
        String scheme = httpsOnly || req.isSecure() ? "https" : "http";
        int port = req.getServerPort();
        String showPort = upgrade || port == 80 || port == 443 ? "" : ":" + port;
        return scheme + "://" + (www ? host.substring(4) : host) + showPort + rest;
    }

    private static boolean fromThisSite(HttpServletRequest req) {
        String origin = req.getHeader("Origin");
        if (origin == null) return false;
        try {
            return req.getServerName().equalsIgnoreCase(URI.create(origin).getHost());
        } catch (IllegalArgumentException e) {
            return false;
        }
    }

    private static void refuse(HttpServletResponse res, int status, String why) throws IOException {
        res.setStatus(status);
        res.setContentType("application/json");
        res.setHeader("Cache-Control", "no-store");
        res.getWriter().write("{\"ok\":false,\"why\":\"" + why + "\"}");
    }
}
