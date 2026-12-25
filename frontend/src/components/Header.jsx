import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";

const HELP = [
  ["/services.html", "Homes and apartments"],
  ["/food-businesses.html", "Restaurants, cafes and cloud kitchens"],
  ["/short-stays.html", "Airbnb, homestays and rentals"],
  ["/hotels.html", "Hotels and resorts"],
  ["/pest-termites.html", "Building sites and termite work"],
  ["/government.html", "Corporate, government, schools and healthcare"],
];
/* pages that light up the "Who we help" button */
const HELP_ONLY = ["/food-businesses.html", "/short-stays.html", "/hotels.html", "/government.html"];
const MAIN = [
  ["/amc.html", "AMC plans"],
  ["/how-it-works.html", "How it works"],
  ["/locations.html", "Locations"],
  ["/blog.html", "Blog"],
  ["/contact.html", "Contact"],
];
const MOBILE = [
  [
    "Pest control",
    [
      ["/pest-bed-bugs.html", "Bed bugs"],
      ["/services.html", "All pests"],
      ["/amc.html", "Yearly plans (AMC)"],
      ["/safety.html", "Safety and rules"],
      ["/emergency.html", "Emergency numbers"],
    ],
  ],
  [
    "BugZero",
    [
      ["/how-it-works.html", "How it works"],
      ["/prepare.html", "Prepare for a visit"],
      ["/locations.html", "Locations"],
      ["/about.html", "About us"],
      ["/blog.html", "Blog"],
      ["/careers.html", "Careers and jobs"],
      ["/faq.html", "Questions"],
      ["/contact.html", "Contact"],
    ],
  ],
];

export default function Header() {
  const { pathname, key } = useLocation();
  const [help, setHelp] = useState(false);
  const [menu, setMenu] = useState(false);
  const dropdown = useRef(null),
    helpButton = useRef(null),
    mobile = useRef(null),
    summary = useRef(null);

  useEffect(() => {
    setHelp(false);
    setMenu(false);
  }, [key]);

  useEffect(() => {
    const click = (e) => {
      if (!dropdown.current.contains(e.target)) setHelp(false);
      if (!mobile.current.contains(e.target)) setMenu(false);
    };
    const escape = (e) => {
      if (e.key !== "Escape") return;
      if (help) {
        setHelp(false);
        helpButton.current.focus();
      }
      if (menu) {
        setMenu(false);
        summary.current.focus();
      }
    };
    document.addEventListener("click", click);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", click);
      document.removeEventListener("keydown", escape);
    };
  }, [help, menu]);

  const link = ([to, label]) => (
    <Link key={to} to={to} aria-current={pathname === to ? "page" : undefined}>
      {label}
    </Link>
  );

  return (
    <header>
      <div className="w">
        <Link to="/" aria-label="BugZero 24/7 Pest Control Goa, home">
          <img src="/logo.svg" alt="BugZero 24/7" width="196" height="46" />
        </Link>
        <nav className="top0" aria-label="Main">
          {link(["/", "Home"])}
          {link(["/services.html", "Services"])}
          <div
            className="dd"
            ref={dropdown}
            onBlur={(e) => {
              if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setHelp(false);
            }}
          >
            <button
              ref={helpButton}
              type="button"
              aria-expanded={help}
              aria-controls="ddp"
              className={HELP_ONLY.includes(pathname) ? "cur" : undefined}
              onClick={() => setHelp(!help)}
            >
              Who we help
              <svg viewBox="0 0 12 8" aria-hidden="true">
                <path d="M1 1.500L6 6.500 11 1.500" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
            <div id="ddp" hidden={!help}>
              {HELP.map(link)}
            </div>
          </div>
          {MAIN.map(link)}
        </nav>
        <Link className="btn" to="/book.html">
          Book now
        </Link>
        <details className="menu" ref={mobile} open={menu} onToggle={(e) => setMenu(e.currentTarget.open)}>
          <summary ref={summary} aria-label="Menu">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7H20M4 12H20M4 17H20" />
            </svg>
          </summary>
          <div>
            {link(["/", "Home"])}
            <b>Who we help</b>
            {HELP.map(link)}
            {MOBILE.map(([title, links]) => [<b key={title}>{title}</b>, ...links.map(link)])}
          </div>
        </details>
      </div>
    </header>
  );
}
