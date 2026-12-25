package in.pestcontrolgoa.site.common;

import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;

/** The answer to every form post. "why" is a short code that the page turns into words. */
public record ApiResult(boolean ok, String why) {

    public static ResponseEntity<Object> done() {
        return send(200, new ApiResult(true, ""));
    }

    public static ResponseEntity<Object> fail(int status, String why) {
        return send(status, new ApiResult(false, why));
    }

    public static ResponseEntity<Object> send(int status, Object body) {
        return ResponseEntity.status(status).cacheControl(CacheControl.noStore()).body(body);
    }
}
