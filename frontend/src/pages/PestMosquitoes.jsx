import { Link } from "react-router";
import TreatmentFilm from "../components/film/TreatmentFilm.jsx";

export const meta = {
  title: "Mosquito control in Goa: larvae and fogging | BugZero",
  description:
    "Mosquito control in Goa. Larvae treatment for drains and still water, treatment of resting places, and fogging where the health authority approves it.",
  hero: "/man-fog.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Mosquito control in Goa: larvae and fogging",
      description:
        "Mosquito control in Goa. Larvae treatment for drains and still water, treatment of resting places, and fogging where the health authority approves it.",
      serviceType: "Pest control",
      areaServed: { "@type": "State", name: "Goa" },
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/pest-mosquitoes.html",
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
          name: "Mosquito control in Goa: larvae and fogging",
          item: "https://pestcontrolgoa.in/pest-mosquitoes.html",
        },
      ],
    },
  ],
};

export default function PestMosquitoes() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/services.html">Services</Link>
          {" / Mosquitoes"}
        </p>
      </div>
      <div className="w">
        <section className="ph pest">
          <div className="pt">
            <h1>Mosquito control in Goa</h1>
            <p>They need still water to breed. Find the water and you find the problem.</p>
            <div className="bt">
              <Link to="/book.html?pest=mosquito" className="btn">
                Book a visit
              </Link>
            </div>
          </div>
          <div className="pbig man">
            <img
              style={{ aspectRatio: "402/1040" }}
              src="/man-fog.webp"
              alt="Technician in a respirator with a fogging machine"
              className="p-fog"
            />
            <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
              <use href="#b-mosquito" x="8" y="8" width="84" height="84" />
            </svg>
          </div>
        </section>
      </div>
      <section className="sec" id="watch">
        <div className="w">
          <h2>Watch the treatment</h2>
          <TreatmentFilm film="mosquito" />
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="w two2">
          <div>
            <h2>Signs to look for</h2>
            <ul className="ticks">
              <li>Bites, often at dusk or early morning</li>
              <li>Tiny wriggling larvae in still water</li>
              <li>Mosquitoes resting in dark corners</li>
              <li>More of them a week or two after rain</li>
            </ul>
            <p className="m aka">Also called machhar in Hindi.</p>
          </div>
          <div>
            <h2>Where they hide</h2>
            <ul className="ticks">
              <li>In flower pot trays, coolers and buckets</li>
              <li>In uncovered tanks and blocked gutters</li>
              <li>In drains and garden ponds</li>
              <li>Under furniture and in dense plants</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="sec" id="larvae" style={{ paddingTop: "0" }}>
        <div className="w two2">
          <div>
            <h2>Mosquito larvae treatment</h2>
            <p>
              Young mosquitoes, called larvae, live in still water before they can fly or bite. Treating them
              there stops the next batch. Fogging only reaches the adults.
            </p>
            <p>
              We look for the water first and tell you what to empty or cover. We treat only what is left.
            </p>
          </div>
          <div>
            <h3 className="h3">Water we can treat</h3>
            <ul className="ticks">
              <li>Open drains, gutters and soak pits</li>
              <li>Lift pits, basements and flooded building sites</li>
              <li>Still water in gardens and compounds that cannot be drained</li>
            </ul>
            <h3 className="h3" style={{ marginTop: "22px" }}>
              Water we do not treat
            </h3>
            <ul className="ticks nots">
              <li>Drinking water tanks and wells. Clean them and keep them covered.</li>
              <li>Fish ponds, streams and fields</li>
            </ul>
            <p className="m" style={{ marginTop: "16px" }}>
              We agree how often to come after we see the site. Rain can wash the treatment away, so the
              monsoon needs closer care.
            </p>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w split">
          <div>
            <h2>How we treat mosquitoes</h2>
            <p className="lede">
              Mosquitoes fly in from next door, so this needs regular care, especially in the monsoon.
            </p>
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
            <li>We look for breeding water first.</li>
            <li>We treat the larvae in water that cannot be emptied, such as drains, pits and basements.</li>
            <li>We treat the places they rest.</li>
            <li>
              Indoors, we use a fine ULV mist with everyone out. Outdoors, we use ULV mist, diesel-based
              thermal fogging or both. In Goa, mosquito fogging needs approval from the health authority first
              (Health Department circular, 19 June 2026). We fix a date only once that approval is in place.
            </li>
          </ol>
        </div>
      </section>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>What you can do</h2>
            <ul className="ticks">
              <li>Empty pots, trays and tyres every week.</li>
              <li>Cover water tanks.</li>
              <li>Fit or repair window mesh.</li>
            </ul>
          </div>
          <div className="note2">
            <div className="nz">
              <img className="face" src="/face-focus.webp" alt="" width="240" height="240" />
              <h3>Why act early</h3>
            </div>
            <p>In Goa they can spread dengue, malaria and chikungunya.</p>
            <h3 style={{ marginTop: "22px" }}>Keep them away</h3>
            <p>
              {"A "}
              <Link to="/amc.html">yearly plan (AMC)</Link>
              {" can include mosquito care, on dates that suit the season."}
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
            <summary>Is one round of fogging enough?</summary>
            <p>
              No. Fogging works on the adult mosquitoes that are there that day. We look for the still water
              where they breed, and recommend a visit every week while they are active.
            </p>
          </details>
          <details>
            <summary>Do you fog housing societies and gardens?</summary>
            <p>Yes, outdoors, where the health authority approves it. Tell us the size of the compound.</p>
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
