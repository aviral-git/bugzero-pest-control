package in.pestcontrolgoa.site.enquiry;

public interface Mailer {

    /** Sends one plain text mail. Throws a MailException if it could not be handed over. */
    void send(String to, String replyTo, String subject, String body);
}
