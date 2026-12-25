import { Link } from "react-router";
import SelfCheck from "../components/SelfCheck.jsx";
import TreatmentFilm from "../components/film/TreatmentFilm.jsx";

export const meta = {
  title: "Bed bug treatment in Goa: spray, odourless or heat | BugZero",
  description:
    "Bed bug treatment in Goa for homes, hotels and Airbnb stays. Choose a spray, an odourless option or heat. Check the signs and see what to do tonight.",
  hero: "/man-spray.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Bed bug treatment in Goa: spray, odourless or heat",
      description:
        "Bed bug treatment in Goa for homes, hotels and Airbnb stays. Choose a spray, an odourless option or heat. Check the signs and see what to do tonight.",
      serviceType: "Pest control",
      areaServed: { "@type": "State", name: "Goa" },
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/pest-bed-bugs.html",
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
          name: "Bed bug treatment in Goa: spray, odourless or heat",
          item: "https://pestcontrolgoa.in/pest-bed-bugs.html",
        },
      ],
    },
  ],
};

export default function PestBedBugs() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/services.html">Services</Link>
          {" / Bed bugs"}
        </p>
      </div>
      <div className="w">
        <section className="ph pest">
          <div className="pt">
            <h1>Bed bug treatment in Goa</h1>
            <p>They arrive in luggage and furniture. A clean room can have them too.</p>
            <div className="bt">
              <Link to="/book.html?pest=bedbug" className="btn">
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
              <use href="#b-bedbug" x="8" y="8" width="84" height="84" />
            </svg>
          </div>
        </section>
      </div>
      <section className="sec" id="watch">
        <div className="w">
          <h2>Watch the treatment</h2>
          <TreatmentFilm film="bedbug" />
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="w two2">
          <div>
            <h2>Signs to look for</h2>
            <ul className="ticks">
              <li>Itchy bites, often in a line</li>
              <li>Small dark spots on sheets or mattress seams</li>
              <li>Pale shed skins in the bed frame</li>
              <li>A sweet, musty smell in a bad case</li>
            </ul>
            <p className="m aka">Also called khatmal in Hindi.</p>
          </div>
          <div>
            <h2>Where they hide</h2>
            <ul className="ticks">
              <li>In mattress seams and bed joints</li>
              <li>Behind headboards and picture frames</li>
              <li>In sofas and curtains</li>
              <li>In suitcases and bags</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="w">
          <SelfCheck
            id="bedcheck"
            bookTo="/book.html?pest=bedbug"
            items={[
              "Bites or itchy marks, often in a line, after sleeping in one bed",
              "Small dark spots on the sheet or mattress seam that smear when wet",
              "Pale shed skins or tiny white eggs in the seams",
              "A flat, reddish-brown bug about the size of an apple seed",
              "A sweet, musty smell near the bed",
              "A guest, or new luggage or second-hand furniture, in the last few months",
            ]}
            results={[
              {
                from: 1,
                level: "low",
                title: "Keep looking",
                body: "One sign can have other causes, such as mosquitoes or an allergy. Check the seams again tonight with a torch, and send us a photo of anything you find.",
              },
              {
                from: 2,
                level: "mid",
                title: "It could be bed bugs",
                body: "Leave the bedding and furniture where they are, so that they do not spread. Send us photos and book an inspection.",
              },
              {
                from: 4,
                level: "high",
                title: "It is very likely",
                body: "Do not spray, and do not move to another room. Call or book now. The earlier we treat, the fewer rooms it reaches.",
              },
            ]}
            start={["Tick what applies", "Your result shows here. Nothing is sent or saved."]}
          >
            <h2>Could it be bed bugs?</h2>
            <p className="lede">
              Use a torch. Look at the mattress seams, the bed joints and the back of the headboard.
            </p>
          </SelfCheck>
        </div>
      </section>
      <section className="sec grey">
        <div className="w two2">
          <div>
            <h2>Tonight, do this</h2>
            <ol className="how">
              <li>Stay in the same room. If you move, they follow you.</li>
              <li>Take photos of any bug, spot or skin.</li>
              <li>Put bedding and clothes in sealed bags before you carry them through the house.</li>
              <li>
                Wash them, then run them in a dryer on high heat for at least 30 minutes. Washing alone may
                not kill the bugs and eggs.
              </li>
              <li>Pull the bed away from the wall.</li>
            </ol>
          </div>
          <div>
            <h2>Please do not</h2>
            <ul className="ticks nots">
              <li>Spray the bed yourself. It scatters them into walls and other rooms.</li>
              <li>Put insecticide on a mattress, pillow or skin.</li>
              <li>Throw furniture out in the open, where someone may take it home.</li>
              <li>Sleep on the sofa or in another room.</li>
              <li>Shut the room and wait. Adults can live for many months without feeding.</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="sec" id="options">
        <div className="w">
          <h2>Three ways to treat bed bugs</h2>
          <p className="lede">
            For homes, hotels and Airbnb stays. We inspect first, then suggest what suits the room.
          </p>
          <div className="biz">
            <div>
              <h3>Standard spray</h3>
              <p className="m">
                Seams, joints, skirting and cracks. It has a smell for a while, so the room stays empty and is
                aired after.
              </p>
            </div>
            <div>
              <h3>Odourless option</h3>
              <p className="m">
                For people who are sensitive to smells, and rooms that fill up fast. You still stay out until
                the technician says you can go back in.
              </p>
            </div>
            <div>
              <h3>Heat treatment, an add-on</h3>
              <p className="m">
                Our own heating equipment reaches bugs and eggs deep in seams and joints, without spray. We
                quote for it separately.
              </p>
            </div>
          </div>
          <div className="note2" id="heat" style={{ marginTop: "28px" }}>
            <h3>Before you choose heat</h3>
            <p>
              <b>We work to save your mattress.</b>
              {
                " Most people would rather keep it, so we try that first. If the bugs are too deep inside, we will tell you plainly that it is time to discard it."
              }
            </p>
            <p>
              <b>Heat and fabric.</b>
              {
                " Heat can discolour or damage some fabrics, finishes and fittings. Show us anything delicate or valuable before we start, because we do not accept liability for this kind of change. "
              }
              <Link to="/terms.html#heat">Read the full terms</Link>
            </p>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <div className="hz">
            <img className="face" src="/face-care.webp" alt="" width="240" height="240" />
            <h2>Bed bugs are nobody’s fault</h2>
          </div>
          <div className="biz">
            <div>
              <h3>A clean home can have them</h3>
              <p className="m">
                They come for people, not dirt. They ride in on luggage, clothes and used furniture.
              </p>
            </div>
            <div>
              <h3>They are not known to spread disease</h3>
              <p className="m">
                The bites itch and disturb sleep. See a doctor if they swell badly or look infected.
              </p>
            </div>
            <div>
              <h3>Speed matters most</h3>
              <p className="m">A few bugs in one bed are far simpler to treat than a whole floor.</p>
            </div>
          </div>
          <p className="more">
            <Link to="/short-stays.html">Hosting guests?</Link>{" "}
            <Link to="/hotels.html">Running a hotel?</Link>
          </p>
        </div>
      </section>
      <section className="sec grey">
        <div className="w split">
          <div>
            <h2>How we treat bed bugs</h2>
            <p className="lede">
              Eggs can hatch after the first service, so one is not always enough. We tell you after the
              inspection how many we expect.
            </p>
            <div className="often">
              <p className="oh">What we recommend</p>
              <dl>
                <div>
                  <dt>Number of services</dt>
                  <dd>1 to 3, depending on how far they have spread</dd>
                </div>
                <div>
                  <dt>Second service</dt>
                  <dd>After 18 days</dd>
                </div>
                <div>
                  <dt>Charges</dt>
                  <dd>Each service after the first is charged. It is in your quote.</dd>
                </div>
              </dl>
            </div>
          </div>
          <ol className="how">
            <li>We inspect the bed and the furniture around it.</li>
            <li>
              We treat seams, joints, skirting and cracks. Odourless and heat treatment options are available.
            </li>
            <li>We check nearby rooms when needed.</li>
            <li>We tell you if you need more services, because eggs can hatch after the first.</li>
          </ol>
        </div>
      </section>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>What you can do</h2>
            <ul className="ticks">
              <li>Wash bedding, then dry it on high heat for at least 30 minutes.</li>
              <li>Do not move furniture to other rooms.</li>
              <li>Empty bedside drawers before we arrive.</li>
            </ul>
          </div>
          <div className="note2">
            <div className="nz">
              <img className="face" src="/face-focus.webp" alt="" width="240" height="240" />
              <h3>Why act early</h3>
            </div>
            <p>
              They are not known to spread disease, but the bites itch, disturb sleep and move with luggage to
              new rooms.
            </p>
            <h3 style={{ marginTop: "22px" }}>Keep them away</h3>
            <p>
              {"For hotels, Airbnb homes, homestays and restaurants, a "}
              <Link to="/amc.html">yearly plan (AMC)</Link>
              {" can include bed bugs. For your own home, we quote for each job."}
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
            <summary>Can you come the same day?</summary>
            <p>
              Call us at any hour with your area. We tell you the next available time, and what to do until we
              arrive.
            </p>
          </details>
          <details>
            <summary>Do I have to throw the mattress away?</summary>
            <p>
              Usually not. We always try to save it first. If the bugs are deep inside, we may advise you to
              discard it.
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
            <Link to="/pest-rats.html">
              <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#b-rat" x="8" y="8" width="84" height="84" />
              </svg>
              <b>Rats and mice</b>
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
