import { Link } from "react-router";
import TreatmentFilm from "../components/film/TreatmentFilm.jsx";

export const meta = {
  title: "Cockroach control in Goa: gel and spray | BugZero",
  description:
    "Cockroach control in Goa for homes, kitchens and restaurants. Gel bait or spray, chosen after an inspection. Signs, treatment steps and how to get ready.",
  hero: "/man-torch.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Cockroach control in Goa: gel and spray",
      description:
        "Cockroach control in Goa for homes, kitchens and restaurants. Gel bait or spray, chosen after an inspection. Signs, treatment steps and how to get ready.",
      serviceType: "Pest control",
      areaServed: { "@type": "State", name: "Goa" },
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/pest-cockroaches.html",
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
          name: "Cockroach control in Goa: gel and spray",
          item: "https://pestcontrolgoa.in/pest-cockroaches.html",
        },
      ],
    },
  ],
};

export default function PestCockroaches() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/services.html">Services</Link>
          {" / Cockroaches"}
        </p>
      </div>
      <div className="w">
        <section className="ph pest">
          <div className="pt">
            <h1>Cockroach control in Goa</h1>
            <p>You usually see one. The rest are behind the fridge, under the sink and in the drain.</p>
            <div className="bt">
              <Link to="/book.html?pest=cockroach" className="btn">
                Book a visit
              </Link>
            </div>
          </div>
          <div className="pbig man">
            <img
              style={{ aspectRatio: "381/1040" }}
              src="/man-torch.webp"
              alt="Technician inspecting with a torch"
              className="p-torch"
            />
            <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
              <use href="#b-cockroach" x="8" y="8" width="84" height="84" />
            </svg>
          </div>
        </section>
      </div>
      <section className="sec" id="watch">
        <div className="w">
          <h2>Watch the treatment</h2>
          <TreatmentFilm film="cockroach" />
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="w two2">
          <div>
            <h2>Signs to look for</h2>
            <ul className="ticks">
              <li>One in the kitchen at night when you switch on the light</li>
              <li>Droppings like ground pepper in drawers and cabinets</li>
              <li>Small brown egg cases in corners</li>
              <li>A stale, oily smell in closed cupboards</li>
            </ul>
            <p className="m aka">Also called tilchatta in Hindi.</p>
          </div>
          <div>
            <h2>Where they hide</h2>
            <ul className="ticks">
              <li>Behind the fridge, stove and microwave</li>
              <li>Under the sink and round the pipes</li>
              <li>In drains and floor traps</li>
              <li>In cabinet hinges and cracks</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w split">
          <div>
            <h2>How we treat cockroaches</h2>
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
            <li>We find where they hide before treating anything.</li>
            <li>
              We place gel bait in the cracks they use, away from food and hands. They eat it, go back to hide
              and pass it on to others.
            </li>
            <li>We treat drains and gaps where the inspection shows a need.</li>
            <li>We show you which leaks and gaps are feeding the problem.</li>
          </ol>
        </div>
      </section>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>What you can do</h2>
            <ul className="ticks">
              <li>Do not spray over the gel or wipe it away.</li>
              <li>Keep bins closed and empty them at night.</li>
              <li>Fix dripping taps and wipe up water before bed.</li>
            </ul>
          </div>
          <div className="note2">
            <div className="nz">
              <img className="face" src="/face-focus.webp" alt="" width="240" height="240" />
              <h3>Why act early</h3>
            </div>
            <p>
              They can carry germs from drains to food, and their droppings can set off asthma and allergies.
            </p>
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
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="faqp w">
          <h2>Common questions</h2>
          <details open>
            <summary>Can you treat a kitchen we use every day?</summary>
            <p>
              Yes. Gel bait suits many working kitchens, because it goes in small dots inside cracks. Food and
              utensils must still be put away first.
            </p>
          </details>
          <details>
            <summary>What about children and pets?</summary>
            <p>
              Tell us before we start. We choose the method and place with them in mind, and tell you which
              rooms to stay out of and for how long.
            </p>
          </details>
        </div>
      </section>
      <section className="sec grey">
        <div className="w">
          <h2>Other pests</h2>
          <div className="plinks small">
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
