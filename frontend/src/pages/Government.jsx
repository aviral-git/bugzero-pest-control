import { Link } from "react-router";
import SiteField from "../components/SiteField.jsx";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Office, school and hospital pest control in Goa | BugZero",
  description:
    "Enterprise pest control in Goa for corporate offices, government establishments, schools, hospitals and clinics. One plan, a written quotation and records.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Office, school and hospital pest control in Goa",
      description:
        "Enterprise pest control in Goa for corporate offices, government establishments, schools, hospitals and clinics. One plan, a written quotation and records.",
      serviceType: "Pest control",
      areaServed: { "@type": "State", name: "Goa" },
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/government.html",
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
          name: "Office, school and hospital pest control in Goa",
          item: "https://pestcontrolgoa.in/government.html",
        },
      ],
    },
  ],
};

export default function Government() {
  return (
    <>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Enterprise pest control for work, study and care</h1>
            <p>
              For corporate offices, government establishments, schools, hospitals and clinics in Goa. One
              plan for one site or many, with every visit on paper.
            </p>
            <div className="bt">
              <Link to="/contact.html#write" className="btn">
                Request a site inspection
              </Link>
              <Link to="/contact.html#write" className="btn ghost">
                Ask for a quotation
              </Link>
            </div>
          </div>
          <div className="pbig b">
            <img
              className="cast c-advisor"
              src="/man-advisor.webp"
              alt="BugZero advisor in an orange vest with a tablet"
              width="504"
              height="1338"
            />
          </div>
        </section>
      </div>
      <section className="sec" id="corporate">
        <div className="w">
          <h2>Who this is for</h2>
          <div className="biz ent">
            <div>
              <h3>Corporate offices</h3>
              <p className="m">
                Desks, pantries, washrooms, server rooms and stores. General pest control as one visit or on a
                yearly plan. We work after hours, on weekends or on holidays.
              </p>
            </div>
            <div id="schools">
              <h3>Schools and colleges</h3>
              <p className="m">
                Classrooms, canteens, hostels, toilets and grounds. We plan the work for holidays and
                weekends, so that rooms can air before children return. Traps and bait stay locked and out of
                reach.
              </p>
            </div>
            <div id="healthcare">
              <h3>Hospitals and clinics</h3>
              <p className="m">
                Kitchens, stores, waste areas, corridors and staff rooms. We agree every area, method and time
                with your infection control team first. Gel, traps and closed gaps come before any spray, and
                we do not treat a room with patients in it.
              </p>
            </div>
            <div>
              <h3>One yearly plan</h3>
              <p className="m">
                {
                  "Choose from general pest control, mosquitoes, rodents and outdoor snake prevention, for one building or many. One contact person, one calendar and one set of records. "
                }
                <Link to="/amc.html#cover">What a plan covers</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec grey" id="government">
        <div className="w">
          <h2>Government establishments</h2>
          <p className="lede">
            We handle pest control for Government of Goa departments. These are the areas that need the most
            care.
          </p>
          <div className="biz">
            <div>
              <h3>Record rooms and files</h3>
              <p className="m">
                Termites and rats destroy paper. We check shelves, walls and floors, and keep liquids away
                from files.
              </p>
            </div>
            <div>
              <h3>General pest control</h3>
              <p className="m">
                Cockroaches, ants, spiders, silverfish and lizards in offices, counters and canteens, treated
                when the public is not in the building.
              </p>
            </div>
            <div>
              <h3>ULV fogging</h3>
              <p className="m">
                A very fine, cool mist for halls, corridors and offices after hours. Staff stay out until we
                say so.
              </p>
            </div>
            <div>
              <h3>Staff quarters and guest houses</h3>
              <p className="m">
                Bed bugs, termites and general pests, planned around the people who live there.
              </p>
            </div>
            <div>
              <h3>Old buildings</h3>
              <p className="m">
                Wood borers and termites in beams, doors and windows. We inspect the wood before we suggest a
                treatment.
              </p>
            </div>
            <div>
              <h3>Rodents</h3>
              <p className="m">
                Locked bait boxes, traps and closed gaps in stores, false ceilings, drains and grounds.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>How we work with your organisation</h2>
            <ol className="how">
              <li>We inspect the site with your officer, facility manager or caretaker.</li>
              <li>You get a written quotation: areas, pests, method and dates.</li>
              <li>We start once we have your written approval or work order.</li>
              <li>We work in the evening, on a weekend or on a holiday if that suits you.</li>
              <li>You get a signed record of each visit for your file, and a bill.</li>
            </ol>
          </div>
          <div>
            <h2>Papers you can ask us for</h2>
            <ul className="ticks">
              <li>Our pest control licence</li>
              <li>Labels of the insecticides we plan to use</li>
              <li>A record of each visit, with what we found and used</li>
              <li>Advice for staff before and after the treatment</li>
            </ul>
            <p>Visits between 8 pm and 8 am carry a night service fee. The quotation shows it.</p>
            <p className="m">
              In Goa, mosquito fogging needs approval from the health authority first (Health Department
              circular, 19 June 2026). We fix a date only once that approval is in place.
            </p>
          </div>
        </div>
      </section>
      <p className="w salesline">
        {"For a quote for your business, email "}
        <SiteField name="emailSales" fallback="sales@pestcontrolgoa.in" />
      </p>
      <p className="w m govn">
        BugZero is a private business. This page describes our work. It does not mean that the Government of
        Goa endorses us.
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
