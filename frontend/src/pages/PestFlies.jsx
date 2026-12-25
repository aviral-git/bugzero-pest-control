import { Link } from "react-router";
import TreatmentFilm from "../components/film/TreatmentFilm.jsx";

export const meta = {
  title: "Fly control in Goa for kitchens and homes | BugZero",
  description:
    "Fly control in Goa for restaurants, kitchens and homes. We find where flies breed, tell you what to clean and treat where they rest. Signs and steps.",
  hero: "/man-advisor.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Fly control in Goa for kitchens and homes",
      description:
        "Fly control in Goa for restaurants, kitchens and homes. We find where flies breed, tell you what to clean and treat where they rest. Signs and steps.",
      serviceType: "Pest control",
      areaServed: { "@type": "State", name: "Goa" },
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/pest-flies.html",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://pestcontrolgoa.in/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Pest control services",
          item: "https://pestcontrolgoa.in/services.html",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Fly control in Goa for kitchens and homes",
          item: "https://pestcontrolgoa.in/pest-flies.html",
        },
      ],
    },
  ],
};

export default function PestFlies() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/services.html">Services</Link>
          {" / Flies"}
        </p>
      </div>
      <div className="w">
        <section className="ph pest">
          <div className="pt">
            <h1>Fly control in Goa</h1>
            <p>Flies round the counter mean something nearby is letting them breed.</p>
            <div className="bt">
              <Link to="/book.html?pest=fly" className="btn">
                Book a visit
              </Link>
            </div>
          </div>
          <div className="pbig man">
            <img
              style={{ aspectRatio: "392/1040" }}
              src="/man-advisor.webp"
              alt="BugZero advisor with a tablet"
              className="p-advisor"
            />
            <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
              <use href="#b-fly" x="8" y="8" width="84" height="84" />
            </svg>
          </div>
        </section>
      </div>
      <section className="sec" id="watch">
        <div className="w">
          <h2>Watch the treatment</h2>
          <TreatmentFilm film="fly" />
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="w two2">
          <div>
            <h2>Signs to look for</h2>
            <ul className="ticks">
              <li>Flies round bins, drains or fruit</li>
              <li>Small flies rising from a floor drain</li>
              <li>Larvae in a bin or waste area</li>
              <li>Dark specks on lights and walls</li>
            </ul>
            <p className="m aka">Also called makkhi in Hindi.</p>
          </div>
          <div>
            <h2>Where they hide</h2>
            <ul className="ticks">
              <li>In bins and bin rooms</li>
              <li>In drain slime and grease traps</li>
              <li>Under equipment where food collects</li>
              <li>In wet mops and cloths</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w split">
          <div>
            <h2>How we treat flies</h2>
            <p className="lede">Food businesses need regular visits along with daily cleaning.</p>
            <div className="often">
              <p className="oh">What we recommend</p>
              <dl>
                <div>
                  <dt>Fogging, when mosquitoes or flies are active</dt>
                  <dd>Every week</dd>
                </div>
              </dl>
            </div>
          </div>
          <ol className="how">
            <li>We find what they are breeding in.</li>
            <li>We tell you what needs cleaning out, because treatment alone will not hold.</li>
            <li>We treat resting and entry points, with a fine ULV mist indoors where it suits the place.</li>
            <li>
              For food businesses, we advise on mesh, doors and fly traps, and treat only when food is away.
            </li>
          </ol>
        </div>
      </section>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>What you can do</h2>
            <ul className="ticks">
              <li>Close and wash bins every day.</li>
              <li>Clean floor drains and grease traps.</li>
              <li>Keep doors shut or fit mesh.</li>
            </ul>
          </div>
          <div className="note2">
            <div className="nz">
              <img className="face" src="/face-focus.webp" alt="" width="240" height="240" />
              <h3>Why act early</h3>
            </div>
            <p>They move between waste and food, and carry germs on their feet and bodies.</p>
            <h3 style={{ marginTop: "22px" }}>Keep them away</h3>
            <p>
              {"Clean bins, dry drains and covered food matter most. Ask us if your "}
              <Link to="/amc.html">yearly plan (AMC)</Link>
              {" should include flies."}
            </p>
            <h3 style={{ marginTop: "22px" }}>Before you book</h3>
            <p>
              {"We control pests and help keep them away. We do not promise that they will never return. "}
              <Link to="/refunds.html#warranty">Warranty rules</Link>
            </p>
            <p>
              {
                "We use government-approved insecticides. Tell us about babies, pregnancy, breastfeeding, asthma, pets and fish tanks. "
              }
              <Link to="/safety.html">Safety</Link>
            </p>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w">
          <h2>Other pests</h2>
          <div className="plinks small">
            <Link to="/pest-cockroaches.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-cockroach" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Cockroaches</b>
            </Link>
            <Link to="/pest-ants.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-ant" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Ants</b>
            </Link>
            <Link to="/pest-termites.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-termite" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Termites</b>
            </Link>
            <Link to="/pest-rats.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-rat" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Rats and mice</b>
            </Link>
            <Link to="/pest-bed-bugs.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-bedbug" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Bed bugs</b>
            </Link>
            <Link to="/pest-mosquitoes.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-mosquito" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Mosquitoes</b>
            </Link>
            <Link to="/pest-spiders-lizards.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-spider" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Spiders and lizards</b>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
