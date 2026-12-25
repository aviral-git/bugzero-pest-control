import { Link } from "react-router";
import TreatmentFilm from "../components/film/TreatmentFilm.jsx";

export const meta = {
  title: "Spider and lizard control in Goa | BugZero",
  description:
    "Spider and lizard control in Goa. We clear webs, treat the cracks where insects crawl and help you keep lizards out, with no insecticide on lizards.",
  hero: "/man-spray.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Spider and lizard control in Goa",
      description:
        "Spider and lizard control in Goa. We clear webs, treat the cracks where insects crawl and help you keep lizards out, with no insecticide on lizards.",
      serviceType: "Pest control",
      areaServed: { "@type": "State", name: "Goa" },
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/pest-spiders-lizards.html",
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
          name: "Spider and lizard control in Goa",
          item: "https://pestcontrolgoa.in/pest-spiders-lizards.html",
        },
      ],
    },
  ],
};

export default function PestSpidersLizards() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/services.html">Services</Link>
          {" / Spiders and lizards"}
        </p>
      </div>
      <div className="w">
        <section className="ph pest">
          <div className="pt">
            <h1>Spider and lizard control in Goa</h1>
            <p>They follow the food. If small insects gather at your lights, spiders and lizards will too.</p>
            <div className="bt">
              <Link to="/book.html?pest=spider" className="btn">
                Book a visit
              </Link>
            </div>
          </div>
          <div className="pbig man">
            <img
              style={{ aspectRatio: "361/1040" }}
              src="/man-spray.webp"
              alt="Technician with a backpack sprayer"
              className="p-spray"
            />
            <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
              <use href="#b-spider" x="8" y="8" width="84" height="84" />
            </svg>
          </div>
        </section>
      </div>
      <section className="sec" id="watch">
        <div className="w">
          <h2>Watch the treatment</h2>
          <TreatmentFilm film="spider" />
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="w two2">
          <div>
            <h2>Signs to look for</h2>
            <ul className="ticks">
              <li>Webs in corners, frames and behind furniture</li>
              <li>Small round egg sacs in the webs</li>
              <li>Lizard droppings on walls, dark with a white tip</li>
              <li>Many small insects round your lights at night</li>
            </ul>
            <p className="m aka">Also called makdi and chipkali in Hindi.</p>
          </div>
          <div>
            <h2>Where they hide</h2>
            <ul className="ticks">
              <li>In ceiling corners and behind frames</li>
              <li>Behind cupboards and curtains</li>
              <li>Round outdoor lights and verandas</li>
              <li>In wall gaps and stored boxes</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w split">
          <div>
            <h2>How we treat spiders and lizards</h2>
            <p className="lede">
              This is part of our general pest control. One visit often helps, and regular visits keep
              crawling insects down.
            </p>
            <div className="often">
              <p className="oh">What we recommend</p>
              <dl>
                <div>
                  <dt>Best routine</dt>
                  <dd>A yearly plan (AMC) with 4 services</dd>
                </div>
                <div>
                  <dt>Heavy infestation</dt>
                  <dd>One paid re-service after about 20 days</dd>
                </div>
              </dl>
            </div>
          </div>
          <ol className="how">
            <li>We look for the insects that are drawing them in.</li>
            <li>We remove webs and egg sacs.</li>
            <li>We treat skirting, door frames and wall cracks where crawling insects move.</li>
            <li>
              We do not use insecticide on lizards. We help you cut off their food and close the gaps they
              use.
            </li>
          </ol>
        </div>
      </section>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>What you can do</h2>
            <ul className="ticks">
              <li>Use fewer lights near doors and windows at night, or switch to warm yellow ones.</li>
              <li>Dust corners and behind furniture every week.</li>
              <li>Fit mesh on windows and close gaps round pipes.</li>
            </ul>
          </div>
          <div className="note2">
            <div className="nz">
              <img className="face" src="/face-focus.webp" alt="" width="240" height="240" />
              <h3>Why act early</h3>
            </div>
            <p>Most house spiders are harmless. If a bite swells badly or you feel unwell, see a doctor.</p>
            <h3 style={{ marginTop: "22px" }}>Keep them away</h3>
            <p>
              {"A "}
              <Link to="/amc.html">yearly plan (AMC)</Link>
              {" brings us back every three months."}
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
            <Link to="/pest-flies.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-fly" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Flies</b>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
