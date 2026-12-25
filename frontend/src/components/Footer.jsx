import { Link } from "react-router";

export default function Footer() {
  return (
    <footer>
      <div className="w">
        <div className="cols">
          <div>
            <img src="/logo-dark.svg" alt="BugZero 24/7 Pest Control Goa" width="272" height="78" />
            <p>See a bug? Say BugZero.</p>
            <p>
              <a href="mailto:info@pestcontrolgoa.in">info@pestcontrolgoa.in</a>
            </p>
          </div>
          <div>
            <b>Services</b>
            <Link to="/pest-cockroaches.html">Cockroaches</Link>
            <Link to="/pest-ants.html">Ants</Link>
            <Link to="/pest-termites.html">Termites</Link>
            <Link to="/pest-rats.html">Rats and mice</Link>
            <Link to="/pest-bed-bugs.html">Bed bugs</Link>
            <Link to="/pest-mosquitoes.html">Mosquitoes</Link>
            <Link to="/pest-flies.html">Flies</Link>
            <Link to="/pest-spiders-lizards.html">Spiders and lizards</Link>
            <Link to="/pest-wood-borers.html">Wood borers</Link>
            <Link to="/snakes.html">Keeping snakes away</Link>
          </div>
          <div>
            <b>Who we help</b>
            <Link to="/services.html">Homes and apartments</Link>
            <Link to="/food-businesses.html">Restaurants, cafes and cloud kitchens</Link>
            <Link to="/short-stays.html">Airbnb and homestays</Link>
            <Link to="/hotels.html">Hotels and resorts</Link>
            <Link to="/government.html">Corporate, schools and healthcare</Link>
            <Link to="/locations.html">Locations</Link>
          </div>
          <div>
            <b>Company</b>
            <Link to="/about.html">About us</Link>
            <Link to="/how-it-works.html">How it works</Link>
            <Link to="/prepare.html">Prepare for a visit</Link>
            <Link to="/amc.html">Yearly plans (AMC)</Link>
            <Link to="/safety.html">Safety and rules</Link>
            <Link to="/blog.html">Blog</Link>
            <Link to="/careers.html">Careers and jobs</Link>
            <Link to="/contact.html">Contact us</Link>
            <Link to="/book.html">Book a visit</Link>
            <Link to="/faq.html">Questions</Link>
          </div>
          <div>
            <b>Legal</b>
            <Link to="/legal.html">Legal information</Link>
            <Link to="/terms.html">Terms and conditions</Link>
            <Link to="/privacy.html">Privacy policy</Link>
            <Link to="/refunds.html">Refunds and cancellations</Link>
            <Link to="/legal.html#grievance">Make a complaint</Link>
            <Link to="/emergency.html">Emergency numbers</Link>
          </div>
        </div>
        <div className="kok" lang="kok">
          <p>
            <span>बगझिरो 24/7 पेस्ट कंट्रोल | गोंय</span>{" "}
            <span>
              {"भेट दिल्ल्या खातीर देव बरें करूं "}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#F79E1B"
                  d="M12 21C5 15.5 2 12 2 8.2A5.2 5.2 0 0 1 12 6a5.2 5.2 0 0 1 10 2.2C22 12 19 15.5 12 21z"
                />
              </svg>
            </span>
          </p>
        </div>
        <div className="base">
          <p>© 2026 BugZero. All rights reserved.</p>
          <p>Calls and visits, 24 hours a day, 7 days a week</p>
        </div>
      </div>
    </footer>
  );
}
