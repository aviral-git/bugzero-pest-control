package in.pestcontrolgoa.site.enquiry;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

/** For development only (profile "dev"): shows the mail in the log instead of sending it. */
@Component
@Profile("dev")
class ConsoleMailer implements Mailer {

    private static final Logger log = LoggerFactory.getLogger(ConsoleMailer.class);

    @Override
    public void send(String to, String replyTo, String subject, String body) {
        log.info("DEV: this mail was NOT sent\nTo: {}\nReply-To: {}\nSubject: {}\n\n{}", to, replyTo, subject, body);
    }
}
