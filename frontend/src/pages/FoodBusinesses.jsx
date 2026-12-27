import { Link } from "react-router";
import SelfCheck from "../components/SelfCheck.jsx";
import SiteField from "../components/SiteField.jsx";
import TreatmentFilm from "../components/film/TreatmentFilm.jsx";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Restaurant and cloud kitchen pest control in Goa | BugZero",
  description:
    "Pest control in Goa for restaurants, cafes, cloud kitchens and canteens. Night visits, food safety first and written records for your FSSAI file.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Restaurant and cloud kitchen pest control in Goa",
      description:
        "Pest control in Goa for restaurants, cafes, cloud kitchens and canteens. Night visits, food safety first and written records for your FSSAI file.",
      serviceType: "Pest control",
      areaServed: { "@type": "State", name: "Goa" },
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/food-businesses.html",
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
          name: "Restaurant and cloud kitchen pest control in Goa",
          item: "https://pestcontrolgoa.in/food-businesses.html",
        },
      ],
    },
  ],
};

export default function FoodBusinesses() {
  return (
    <>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Pest control for restaurants, cafes and cloud kitchens</h1>
            <p>
              For people who serve food in Goa. Restaurants, cafes, bars, bakeries, cloud kitchens and
              canteens. We come after closing, work in line with the FSSAI rules and leave you a written
              record.
            </p>
            <div className="bt">
              <Link to="/book.html?place=food" className="btn">
                Book a kitchen visit
              </Link>
              <Link to="/contact.html#write" className="btn ghost">
                Request a site inspection
              </Link>
            </div>
          </div>
          <div className="pimg">
            <img
              src="/scene-cafe.svg"
              alt="Cutaway of a cafe with its kitchen, store and drain"
              width="900"
              height="690"
            />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w">
          <h2>Where pests get into a kitchen</h2>
          <p className="lede">We walk your site in this order.</p>
          <ol className="walk">
            <li>
              <b>Deliveries</b>
              <span>Cartons, crates and sacks can carry cockroaches and eggs in.</span>
            </li>
            <li>
              <b>Dry store</b>
              <span>Food on the floor or against a wall gives rats cover.</span>
            </li>
            <li>
              <b>Prep and cook line</b>
              <span>Warm motors, wheels and joints hide cockroaches.</span>
            </li>
            <li>
              <b>Sinks and drains</b>
              <span>Water and slime feed cockroaches and small flies.</span>
            </li>
            <li>
              <b>Service, bar and packing</b>
              <span>Sugar, syrup and sauces bring ants and flies.</span>
            </li>
            <li>
              <b>Bins and back door</b>
              <span>Open bins and door gaps let in flies and rats.</span>
            </li>
          </ol>
        </div>
      </section>
      <section className="w scenew">
        <div className="pband flip">
          <img
            src="/photo-kitchen.webp"
            alt="BugZero technician checking under a restaurant counter with a torch while the chef looks on"
            width="1100"
            height="1074"
            loading="lazy"
          />
          <div>
            <h2>We look where the grease goes</h2>
            <p>
              Under counters, behind the cooking line and inside the drains. You get a written record of what
              we found.
            </p>
            <div className="bt">
              <Link to="/book.html?place=food" className="btn">
                Book a kitchen visit
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="sec grey" id="cloud">
        <div className="w split">
          <div>
            <h2>Cloud and commercial kitchens</h2>
            <p className="lede">
              Shared kitchens, hotel kitchens, caterers, central kitchens and canteens hardly ever stop. We
              plan around that.
            </p>
            <img
              src="/scene-cloud.svg"
              alt="Cutaway of a delivery kitchen with its store and drains"
              width="900"
              height="690"
              loading="lazy"
              style={{ display: "block", width: "100%", maxWidth: "460px", height: "auto" }}
            />
          </div>
          <dl className="trio">
            <div>
              <dt>One plan for the whole building</dt>
              <dd>
                Treat one unit alone and pests move next door. We treat the units, drains, bin room and rider
                area together.
              </dd>
            </div>
            <div>
              <dt>Visits in your quiet hours</dt>
              <dd>
                We work between the last order and the first prep, unit by unit if orders must keep moving.
              </dd>
            </div>
            <div>
              <dt>A record for each unit</dt>
              <dd>Each brand or tenant gets its own copy for its own FSSAI file.</dd>
            </div>
            <div>
              <dt>Bait and traps before sprays</dt>
              <dd>We spray only where the inspection shows a need.</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="w" id="licensed" style={{ paddingTop: "72px" }}>
        <div className="alert">
          <h2>Use only a licensed pest control operator</h2>
          <p className="lede">
            Do not let kitchen staff or an unlicensed vendor spray insecticide in a food business. Commercial
            pest control needs a licence under the Insecticides Act, 1968. In Goa, the Directorate of
            Agriculture gives it.
          </p>
          <p>
            <b>Ask any company for these before work starts, including us:</b>
          </p>
          <ul className="ticks">
            <li>A valid pest control licence for Goa</li>
            <li>The label of each insecticide, showing its registration number</li>
            <li>A signed record of the product, date and area treated</li>
          </ul>
        </div>
      </section>
      <section className="sec" id="fssai">
        <div className="w why">
          <div>
            <h2>What the FSSAI rules ask for</h2>
            <p className="lede">
              Licensed food businesses must follow Schedule 4 of the FSSAI licensing regulations.
            </p>
            <table className="rules">
              <thead>
                <tr>
                  <th>The rule, in short</th>
                  <th>How we help</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Seal holes and drains, screen windows, and fit doors that close by themselves</td>
                  <td>We list every gap we find and what to fit</td>
                </tr>
                <tr>
                  <td>Keep food in pest-proof containers, off the floor and away from walls</td>
                  <td>We check the store and tell your team what to move</td>
                </tr>
                <tr>
                  <td>Treat infestations at once, with permitted products, without risk to food</td>
                  <td>We use government-approved insecticides, only when food is away</td>
                </tr>
                <tr>
                  <td>
                    Record the insecticides used, with dates. Keep pest control records for one year, or the
                    shelf life of the product if that is longer.
                  </td>
                  <td>You get a dated record after every visit</td>
                </tr>
                <tr>
                  <td>
                    Pass the inspection checklist: trained and experienced pest control people, and no signs
                    of pests
                  </td>
                  <td>Trained technicians, and advice on what an inspector would see</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="panel0">
            <div className="slip" role="img" aria-label="Sample visit record for a restaurant kitchen">
              <div className="t">
                <img src="/logo.svg" alt="" />
                <span>Visit record</span>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>Area</th>
                    <th>Found</th>
                    <th>What we did</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Under the sink</td>
                    <td>Cockroaches</td>
                    <td>Gel bait</td>
                  </tr>
                  <tr>
                    <td>Dry store</td>
                    <td>Droppings</td>
                    <td>2 box traps set</td>
                  </tr>
                  <tr>
                    <td>Floor drain</td>
                    <td>Small flies</td>
                    <td>Clean, then treat</td>
                  </tr>
                  <tr>
                    <td>Back door</td>
                    <td>Gap below</td>
                    <td>Fit a brush strip</td>
                  </tr>
                </tbody>
              </table>
              <p>Sample only. A real record also names the product used, the date and the technician.</p>
            </div>
          </div>
        </div>
        <div className="w">
          <h3 className="h3" style={{ marginTop: "44px" }}>
            What changed in 2026
          </h3>
          <ul className="ticks">
            <li>
              Since 1 April, FSSAI licences and registrations no longer expire. The hygiene and pest control
              rules still apply, and a licence can be suspended or cancelled.
            </li>
            <li>
              Inspections now depend on risk. FSSAI looks at your past compliance and any outside audits, so a
              clean record helps you.
            </li>
          </ul>
          <p className="m" style={{ marginTop: "18px" }}>
            {
              "Checked on 24 December 2026. This is a summary, not legal advice. Your food safety officer has the final say. Read the "
            }
            <a
              href="https://www.fssai.gov.in/docs/food-law/regulations/Comp_Licensing_Registration_Version_III_04_12_2026.pdf"
              rel="noopener"
              target="_blank"
            >
              FSSAI regulations
            </a>
            {" and the "}
            <a
              href="https://fssai.gov.in/upload/advisories/2026/03/69c6a23234827order_27032026.pdf"
              rel="noopener"
              target="_blank"
            >
              FSSAI questions and answers on the 2026 changes
            </a>
            .
          </p>
        </div>
      </section>
      <section className="sec grey">
        <div className="w">
          <SelfCheck
            id="kitcheck"
            bookTo="/book.html?place=cloud"
            items={[
              "No food, sacks or cartons touch the floor or the wall",
              "Every drain has a cover, and is scrubbed at closing",
              "No gap under the back door that a pencil could pass through",
              "Windows and vents have mesh with no holes",
              "Bins have lids and go out every night",
              "No dripping taps or standing water overnight",
              "Fridge and freezer motors are pulled out and cleaned at least once a month",
              "Cartons are unpacked at the door, not in the store",
              "Our last pest control record is on file, with product names and dates",
              "Someone in the team is in charge of pests",
            ]}
            results={[
              {
                from: 1,
                level: "high",
                title: "Pests have a way in",
                body: "Start with the floor, the drains and the back door. They matter most. We can walk the site with you and list the fixes.",
              },
              {
                from: 5,
                level: "mid",
                title: "Good start, with gaps",
                body: "Fix the points you could not tick this week. Then book an inspection to see what is already hiding.",
              },
              {
                from: 9,
                level: "low",
                title: "A strong kitchen",
                body: "Keep it that way with fixed visits and a record each time.",
              },
            ]}
            start={["Tick what applies", "Your result shows here. Nothing is sent or saved."]}
          >
            <h2>The 2-minute kitchen check</h2>
            <p className="lede">Tick each point that is true in your kitchen today.</p>
          </SelfCheck>
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <h2>A night visit, step by step</h2>
          <ol className="steps">
            <li>
              <h3>Kitchen closes</h3>
              <p className="m">
                Your team puts food, plates and utensils away. We do not start until it is done.
              </p>
            </li>
            <li>
              <h3>We inspect</h3>
              <p className="m">Torch in hand, from the back door to the bar.</p>
            </li>
            <li>
              <h3>We treat</h3>
              <p className="m">Baits and treatment go in cracks, drains and voids, never on food surfaces.</p>
            </li>
            <li>
              <h3>You open</h3>
              <p className="m">We tell you when to re-enter and which surfaces to wash before you cook.</p>
            </li>
          </ol>
        </div>
      </section>
      <section className="sec grey">
        <div className="w">
          <h2>Watch a kitchen treatment</h2>
          <TreatmentFilm
            film="cockroach"
            label="Choose a treatment"
            choices={[
              ["cockroach", "Cockroaches"],
              ["fly", "Flies"],
              ["rat", "Rats and mice"],
            ]}
          />
        </div>
      </section>
      <section className="sec">
        <div className="w split">
          <div>
            <h2>Before you sign up</h2>
          </div>
          <dl className="trio">
            <div>
              <dt>No warranty for food businesses</dt>
              <dd>
                New stock, staff and waste come in every day, so pests can too. A regular plan is the right
                answer, not a guarantee.
              </dd>
            </div>
            <div>
              <dt>Cleaning matters as much</dt>
              <dd>
                Treatment cannot hold in a kitchen with grease, leaks or open bins. We tell you plainly what
                to fix.
              </dd>
            </div>
            <div>
              <dt>Night service fee</dt>
              <dd>
                Visits between 8 pm and 8 am carry a night service fee. It is in your quote before you agree.
              </dd>
            </div>
          </dl>
        </div>
      </section>
      <p className="w salesline">
        {"For a quote for your business, email "}
        <SiteField name="emailSales" fallback="sales@pestcontrolgoa.in" />
      </p>
      <section className="w">
        <div className="cta">
          <div className="peek">
            <img
              src="/man-call.webp"
              alt="BugZero technician on the phone"
              width="384"
              height="1100"
              loading="lazy"
            />
          </div>
          <div>
            <h2>See a bug? Say BugZero.</h2>
            <p>Send a photo and your area. We tell you what it is and what we suggest.</p>
          </div>
          <div className="three">
            <Link to="/contact.html#write" className="btn dark">
              Send an enquiry
            </Link>
            <WhatsAppLink className="btn white" />
            <Link to="/contact.html#write" className="btn white">
              Email
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
