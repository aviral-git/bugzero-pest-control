import { SITE } from "../config/site.js";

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
  return <span data-f={name}>{name === "whatsapp" ? `+${value}` : value}</span>;
}
