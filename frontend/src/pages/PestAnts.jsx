import { Link } from "react-router";
import TreatmentFilm from "../components/film/TreatmentFilm.jsx";

export const meta = {
  title: "Ant control in Goa for homes and kitchens | BugZero",
  description:
    "Ant control in Goa. We follow the trail, use bait that reaches the nest and close the way in. Signs to look for, treatment steps and how to get ready.",
  hero: "/man-kneel.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Ant control in Goa for homes and kitchens",
      description:
        "Ant control in Goa. We follow the trail, use bait that reaches the nest and close the way in. Signs to look for, treatment steps and how to get ready.",
      serviceType: "Pest control",
      areaServed: { "@type": "State", name: "Goa" },
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/pest-ants.html",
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
          name: "Ant control in Goa for homes and kitchens",
          item: "https://pestcontrolgoa.in/pest-ants.html",
        },
      ],
    },
  ],
};

export default function PestAnts() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/services.html">Services</Link>
          {" / Ants"}
        </p>
      </div>
      <div className="w">
        <section className="ph pest">
          <div className="pt">
            <h1>Ant control in Goa</h1>
            <p>The line on your counter is only the search party. The nest is somewhere else.</p>
            <div className="bt">
              <Link to="/book.html?pest=ant" className="btn">
                Book a visit
              </Link>
            </div>
          </div>
          <div className="pbig man">
            <img
              style={{ aspectRatio: "654/812" }}
              src="/man-kneel.webp"
              alt="Technician placing bait at floor level"
              className="p-kneel"
            />
            <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
              <use href="#b-ant" x="8" y="8" width="84" height="84" />
            </svg>
          </div>
        </section>
      </div>
      <section className="sec" id="watch">
        <div className="w">
          <h2>Watch the treatment</h2>
          <TreatmentFilm film="ant" />
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="w two2">
          <div>
            <h2>Signs to look for</h2>
            <ul className="ticks">
              <li>A steady line that comes back after you wipe it</li>
              <li>Small piles of soil or sand near a wall</li>
              <li>Ants round sugar, pet food or a leaking pipe</li>
              <li>Winged ants indoors</li>
            </ul>
            <p className="m aka">Also called cheenti in Hindi.</p>
          </div>
          <div>
            <h2>Where they hide</h2>
            <ul className="ticks">
              <li>Under floor tiles and in wall gaps</li>
              <li>In plant pots and garden beds</li>
              <li>Behind skirting and switch plates</li>
              <li>Near damp wood</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w split">
          <div>
            <h2>How we treat ants</h2>
            <p className="lede">
              This is part of general pest control. A single visit helps, and regular services keep them down.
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
            <li>We follow the trail to see where it starts.</li>
            <li>We use bait where it suits, so workers carry it back to the nest.</li>
            <li>We treat entry points and outdoor nests where we can reach them.</li>
            <li>We tell you what is drawing them in.</li>
          </ol>
        </div>
      </section>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>What you can do</h2>
            <ul className="ticks">
              <li>Do not spray the trail before we come. It scatters them.</li>
              <li>Store sugar and pet food in closed jars.</li>
              <li>Trim plants that touch the wall or roof.</li>
            </ul>
          </div>
          <div className="note2">
            <div className="nz">
              <img className="face" src="/face-focus.webp" alt="" width="240" height="240" />
              <h3>Why act early</h3>
            </div>
            <p>They get into food and stores, and a small line can become several nests.</p>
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
