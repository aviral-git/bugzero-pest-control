package in.pestcontrolgoa.site.enquiry;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

/** What the page posts. "website" is a hidden box that people never see, so only robots fill it in. */
@JsonIgnoreProperties(ignoreUnknown = true)
public record EnquiryRequest(
        String kind, String box, String subject, String message, String phone, String email, String website,
        Boolean consent, Boolean offers, String version, String ticket, String answer) {}
