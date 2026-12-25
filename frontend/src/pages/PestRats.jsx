import { Link } from "react-router";
import TreatmentFilm from "../components/film/TreatmentFilm.jsx";

export const meta = {
  title: "Rat and rodent control in Goa | BugZero",
  description:
    "Rat and mouse control in Goa for homes, kitchens, hotels and stores. Traps, locked bait stations and closed entry points, with repeat checks on a yearly plan.",
  hero: "/man-kneelbox.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Rat and rodent control in Goa",
      description:
        "Rat and mouse control in Goa for homes, kitchens, hotels and stores. Traps, locked bait stations and closed entry points, with repeat checks on a yearly plan.",
      serviceType: "Pest control",
      areaServed: { "@type": "State", name: "Goa" },
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/pest-rats.html",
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
          name: "Rat and rodent control in Goa",
          item: "https://pestcontrolgoa.in/pest-rats.html",
        },
      ],
    },
  ],
};

export default function PestRats() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/services.html">Services</Link>
          {" / Rats and mice"}
        </p>
      </div>
      <div className="w">
        <section className="ph pest">
          <div className="pt">
            <h1>Rat and rodent control in Goa</h1>
            <p>If you hear scratching above the ceiling at night, they have already found a way in.</p>
            <div className="bt">
              <Link to="/book.html?pest=rat" className="btn">
                Book a visit
              </Link>
            </div>
          </div>
          <div className="pbig man">
            <img
              style={{ aspectRatio: "964/812" }}
              src="/man-kneelbox.webp"
              alt="Technician placing a locked bait box"
              className="p-kneelbox"
            />
            <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
              <use href="#b-rat" x="8" y="8" width="84" height="84" />
            </svg>
          </div>
        </section>
      </div>
      <section className="sec" id="watch">
        <div className="w">
          <h2>Watch the treatment</h2>
          <TreatmentFilm film="rat" />
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="w two2">
          <div>
            <h2>Signs to look for</h2>
            <ul className="ticks">
              <li>Scratching in the roof or walls at night</li>
              <li>Dark droppings along walls and in stores</li>
              <li>Chewed wires, packets or door corners</li>
              <li>Greasy marks along the routes they use</li>
            </ul>
            <p className="m aka">Also called chuha in Hindi.</p>
          </div>
          <div>
            <h2>Where they hide</h2>
            <ul className="ticks">
              <li>In roof spaces and false ceilings</li>
              <li>Behind sacks and boxes</li>
              <li>In drains and pipe shafts</li>
              <li>In garden waste and bin areas</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w split">
          <div>
            <h2>How we treat rats and mice</h2>
            <p className="lede">
              A one-time service covers the inspection, installing traps and bait stations, and closing the
              agreed entry points. For places where rats keep returning, a yearly plan adds repeat checks and
              fresh bait. Food businesses need regular checks.
            </p>
            <div className="often">
              <p className="oh">What we recommend</p>
              <dl>
                <div>
                  <dt>Best routine</dt>
                  <dd>A yearly plan (AMC), with station checks and fresh bait</dd>
                </div>
              </dl>
            </div>
          </div>
          <ol className="how">
            <li>We find their routes and the gaps they use.</li>
            <li>We set box traps or locked bait stations where children and pets cannot reach the bait.</li>
            <li>
              With a one-time service, we install the traps and stations. You or your housekeeping team check
              the traps and clear any catch.
            </li>
            <li>We close the entry points agreed in your quote, because open gaps bring them back.</li>
            <li>
              With a yearly plan (AMC), we also come back on repeat visits to check the stations and replace
              the bait.
            </li>
          </ol>
        </div>
      </section>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>What you can do</h2>
            <ul className="ticks">
              <li>Keep food in hard, closed containers.</li>
              <li>
                Check the traps every day. Wear gloves, seal any catch in a bag and wash your hands after.
              </li>
              <li>Do not move or open bait stations.</li>
              <li>Clear waste and unused boxes near walls.</li>
            </ul>
          </div>
          <div className="note2">
            <div className="nz">
              <img className="face" src="/face-focus.webp" alt="" width="240" height="240" />
              <h3>Why act early</h3>
            </div>
            <p>They can spread diseases such as leptospirosis, spoil food and chew electric wires.</p>
            <h3 style={{ marginTop: "22px" }}>Keep them away</h3>
            <p>
              {"A "}
              <Link to="/amc.html">yearly plan (AMC)</Link>
              {" can include rodents. We come back to check the stations and replace the bait."}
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
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="faqp w">
          <h2>Common questions</h2>
          <details open>
            <summary>Will I find dead rats in the house?</summary>
            <p>
              It can happen when bait is used. That is why we use traps and locked bait stations, and close
              entry points. Your team checks the traps and disposes of any catch.
            </p>
          </details>
          <details>
            <summary>Do you work in warehouses and factories?</summary>
            <p>
              Yes. We mark each trap and station on a plan of the site. A yearly plan adds repeat checks and
              fresh bait.
            </p>
          </details>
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
