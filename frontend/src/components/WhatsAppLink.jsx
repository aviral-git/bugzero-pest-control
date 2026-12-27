import { SITE } from "../config/site.js";

/* Opens our WhatsApp chat in a new tab, or in the app on a phone. */
export default function WhatsAppLink({ children = "WhatsApp", ...rest }) {
  return (
    <a href={SITE.whatsapp} target="_blank" rel="noopener" {...rest}>
      {children}
    </a>
  );
}
