import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { SITE, whatsappLink } from "../config/site.js";
import { pestNames, useChoices } from "../lib/picksStore.js";

const WhatsAppIcon = () => (
  <svg className="wa" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2.500 21.500L4 16.500A9.700 9.700 0 1 1 7.800 20.200Z" fill="#1FAF55" />
    <path
      d="M8.600 6.900c.5-.4 1-.3 1.300.3l.7 1.500c.2.400.1.800-.2 1.100l-.6.700c.7 1.400 1.700 2.300 3.100 3l.7-.7c.3-.3.7-.4 1.100-.2l1.500.7c.6.300.7.800.4 1.300-.6 1-1.500 1.500-2.600 1.300-3.300-.6-6-3.300-6.600-6.500-.2-1.100.2-1.900 1.200-2.500Z"
      fill="#fff"
    />
  </svg>
);

/* the strip with the chosen pests, and the quick contact bar */
export default function FloatingBars() {
  const { picks } = useChoices();
  const booking = useLocation().pathname === "/book.html";
  const [up, setUp] = useState(false);

  useEffect(() => {
    const peek = () => setUp(scrollY > 260);
    peek();
    addEventListener("scroll", peek, { passive: true });
    return () => removeEventListener("scroll", peek);
  }, []);

  /* already on the booking page: go to the Send part instead */
  const toSend = (e) => {
    if (!booking) return;
    e.preventDefault();
    document.querySelector(".bk .msg").scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const whatsapp = (
    <>
      <WhatsAppIcon />
      WhatsApp
    </>
  );

  return (
    <>
      <div
        id="cart"
        className={picks.length && !booking ? "on" : undefined}
        role="region"
        aria-label="Selected pests"
      >
        <span id="ct">{pestNames(picks).join(", ")}</span>
        <Link className="btn" to="/book.html">
          Continue
        </Link>
      </div>
      <div id="quick" className={up ? "up" : undefined} role="region" aria-label="Book or contact BugZero">
        {SITE.whatsapp ? (
          <a className="qw" href={whatsappLink("Hi BugZero, I need help with a pest.")}>
            {whatsapp}
          </a>
        ) : (
          <Link className="qw" to="/contact.html#write">
            {whatsapp}
          </Link>
        )}
        <Link className="qe" to="/contact.html#write">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M3 6H21V18H3ZM3 7L12 13 21 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          Email
        </Link>
        <Link className="q1" to="/book.html" onClick={toSend}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M4 6H20V20H4ZM4 10.500H20M8.500 3V7.500M15.500 3V7.500M8.500 15L11 17.300 15.500 13"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
          Book now
        </Link>
      </div>
    </>
  );
}
