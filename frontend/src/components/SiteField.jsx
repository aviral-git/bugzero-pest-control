import { SITE } from "../config/site.js";
import WhatsAppLink from "./WhatsAppLink.jsx";

/* A company detail from config/site.js. Until it is filled in, the page shows the fallback words. */
export default function SiteField({ name, fallback }) {
  const value = SITE[name];
  if (!value) return <span data-f={name} className="todo">{fallback}</span>;
  if (name.startsWith("email")) {
    return (
      <span data-f={name}>
        <a href={`mailto:${value}`}>{value}</a>
      </span>
    );
  }
  if (name === "whatsapp") {
    return (
      <span data-f={name}>
        <WhatsAppLink>{`+91 ${value.slice(0, 5)} ${value.slice(5)}`}</WhatsAppLink>
      </span>
    );
  }
  return <span data-f={name}>{value}</span>;
}
