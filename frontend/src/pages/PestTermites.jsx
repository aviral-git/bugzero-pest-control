import { Link } from "react-router";
import TreatmentFilm from "../components/film/TreatmentFilm.jsx";

export const meta = {
  title: "Termite treatment in Goa for old and new homes | BugZero",
  description:
    "Anti-termite treatment in Goa for finished homes and new buildings, following IS 6313. Soil and floor joints treated in stages. Signs, steps and how to get ready.",
  hero: "/man-drill.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Termite treatment in Goa for old and new homes",
      description:
        "Anti-termite treatment in Goa for finished homes and new buildings, following IS 6313. Soil and floor joints treated in stages. Signs, steps and how to get ready.",
      serviceType: "Pest control",
      areaServed: { "@type": "State", name: "Goa" },
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/pest-termites.html",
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
          name: "Termite treatment in Goa for old and new homes",
          item: "https://pestcontrolgoa.in/pest-termites.html",
        },
      ],
    },
  ],
};

export default function PestTermites() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/services.html">Services</Link>
          {" / Termites"}
        </p>
      </div>
      <div className="w">
        <section className="ph pest">
          <div className="pt">
            <h1>Termite treatment in Goa</h1>
            <p>They work under the soil and inside the wood, so the damage often shows late.</p>
            <div className="bt">
              <Link to="/book.html?pest=termite" className="btn">
                Book a visit
              </Link>
            </div>
          </div>
          <div className="pbig man">
            <img
              style={{ aspectRatio: "421/1040" }}
              src="/man-drill.webp"
              alt="Technician in a white coverall with a drill"
              className="p-drill"
            />
            <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
              <use href="#b-termite" x="8" y="8" width="84" height="84" />
            </svg>
          </div>
        </section>
      </div>
      <section className="sec" id="watch">
        <div className="w">
          <h2>Watch the treatment</h2>
          <TreatmentFilm
            film="termite"
            label="Choose a building"
            choices={[
              ["termite", "Finished building"],
              ["termitenew", "New building"],
            ]}
          />
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="w two2">
          <div>
            <h2>Signs to look for</h2>
            <ul className="ticks">
              <li>Thin mud lines on walls, pillars or skirting</li>
              <li>Door frames or furniture that sound hollow</li>
              <li>Winged insects or dropped wings near lights after rain</li>
              <li>Paint that bubbles for no clear reason</li>
            </ul>
            <p className="m aka">Also called white ants, or deemak in Hindi.</p>
          </div>
          <div>
            <h2>Where they hide</h2>
            <ul className="ticks">
              <li>In the soil under and beside the building</li>
              <li>In door and window frames</li>
              <li>In roof beams and built-in cupboards</li>
              <li>In stacked timber and cardboard</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w split">
          <div>
            <h2>How we treat termites</h2>
            <p className="lede">
              We follow IS 6313, the Indian Standard for termite treatment. It is a bigger job than other
              treatments. Your quote says how many visits it covers and when we inspect again.
            </p>
          </div>
          <ol className="how">
            <li>We check the walls, wood and ground line and mark what we find.</li>
            <li>
              For an occupied building, we treat the soil and floor joints along the walls. This can mean
              drilling small holes and sealing them.
            </li>
            <li>We treat affected wood where it can be reached.</li>
            <li>For a new building, we treat the soil before the floor goes down.</li>
          </ol>
        </div>
      </section>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>What you can do</h2>
            <ul className="ticks">
              <li>Do not break the mud lines before we see them.</li>
              <li>Keep wood and cardboard off the ground.</li>
              <li>Fix damp walls and leaking pipes.</li>
            </ul>
          </div>
          <div className="note2">
            <div className="nz">
              <img className="face" src="/face-focus.webp" alt="" width="240" height="240" />
              <h3>Why act early</h3>
            </div>
            <p>They eat wood from the inside, so the damage grows for months before you see it.</p>
            <h3 style={{ marginTop: "22px" }}>Keep them away</h3>
            <p>This is a separate job with its own quote. It is not part of a yearly plan.</p>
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
            <summary>Do you give a warranty on termite treatment?</summary>
            <p>
              {
                "For homes, only if it is written on your quote. We do not give one for a heavy infestation or for commercial places. "
              }
              <Link to="/refunds.html#warranty">Warranty rules</Link>.
            </p>
          </details>
          <details>
            <summary>When should a new building be treated?</summary>
            <p>
              Before the floor is laid. Pre-construction anti-termite treatment goes into the soil in stages,
              so call us when the foundation is planned.
            </p>
          </details>
          <details>
            <summary>Can you treat a house we already live in?</summary>
            <p>
              Yes. Post-construction treatment goes along the walls and floor joints. We may drill small holes
              and seal them again.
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
