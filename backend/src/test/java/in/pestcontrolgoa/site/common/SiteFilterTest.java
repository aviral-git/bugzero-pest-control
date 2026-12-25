package in.pestcontrolgoa.site.common;

import static org.assertj.core.api.Assertions.assertThat;

import in.pestcontrolgoa.site.BugZeroProperties;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockFilterChain;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;

class SiteFilterTest {

    private static MockHttpServletResponse visit(boolean httpsOnly, String scheme, String host, int port, String path)
            throws Exception {
        var request = new MockHttpServletRequest("GET", path);
        request.setScheme(scheme);
        request.setSecure(scheme.equals("https"));
        request.setServerName(host);
        request.setServerPort(port);
        var response = new MockHttpServletResponse();
        new SiteFilter(new BugZeroProperties(httpsOnly, null, null)).doFilter(request, response, new MockFilterChain());
        return response;
    }

    @Test
    void onePageOneAddress() throws Exception {
        assertThat(visit(false, "http", "localhost", 8080, "/index.html").getHeader("Location")).isEqualTo("/");
        assertThat(visit(false, "https", "www.pestcontrolgoa.in", 443, "/amc.html").getHeader("Location"))
                .isEqualTo("https://pestcontrolgoa.in/amc.html");
        assertThat(visit(true, "http", "pestcontrolgoa.in", 80, "/amc.html").getHeader("Location"))
                .isEqualTo("https://pestcontrolgoa.in/amc.html");
        assertThat(visit(true, "https", "pestcontrolgoa.in", 443, "/amc.html").getStatus()).isEqualTo(200);
    }

    @Test
    void securityHeaders() throws Exception {
        var plain = visit(false, "http", "localhost", 8080, "/");
        assertThat(plain.getHeader("Content-Security-Policy")).contains("script-src 'self'");
        assertThat(plain.getHeader("Strict-Transport-Security")).isNull();
        assertThat(visit(true, "https", "localhost", 443, "/").getHeader("Strict-Transport-Security")).isNotNull();
    }
}
