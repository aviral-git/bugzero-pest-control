package in.pestcontrolgoa.site.enquiry;

import in.pestcontrolgoa.site.BugZeroProperties;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import java.io.UnsupportedEncodingException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Profile;
import org.springframework.mail.MailPreparationException;
import org.springframework.mail.MailSendException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Component;

@Component
@Profile("!dev")
class SmtpMailer implements Mailer {

    private final JavaMailSender sender;
    private final String from, host;

    SmtpMailer(JavaMailSender sender, BugZeroProperties properties, @Value("${spring.mail.host:}") String host) {
        this.sender = sender;
        this.from = properties.mail().from();
        this.host = host;
    }

    @Override
    public void send(String to, String replyTo, String subject, String body) {
        if (host.isBlank()) throw new MailSendException("SMTP_HOST is not set, so no mail can be sent");
        try {
            MimeMessage message = sender.createMimeMessage();
            MimeMessageHelper mail = new MimeMessageHelper(message, "UTF-8");
            mail.setFrom(from, "BugZero website");
            mail.setTo(to);
            if (!replyTo.isEmpty()) mail.setReplyTo(replyTo);
            mail.setSubject(subject);
            mail.setText(body);
            sender.send(message);
        } catch (MessagingException | UnsupportedEncodingException e) {
            throw new MailPreparationException(e);
        }
    }
}
