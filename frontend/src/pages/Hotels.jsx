import { Link } from "react-router";
import SiteField from "../components/SiteField.jsx";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Pest control for hotels and resorts in Goa | BugZero",
  description:
    "Quiet pest control for hotels and resorts in Goa: general pest control, bed bugs, rodents and outdoor thermal fogging, with a record after every visit.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Pest control for hotels and resorts in Goa",
      description:
        "Quiet pest control for hotels and resorts in Goa: general pest control, bed bugs, rodents and outdoor thermal fogging, with a record after every visit.",
      serviceType: "Pest control",
      areaServed: { "@type": "State", name: "Goa" },
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/hotels.html",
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
          name: "Pest control for hotels and resorts in Goa",
          item: "https://pestcontrolgoa.in/hotels.html",
        },
      ],
    },
  ],
};

export default function Hotels() {
  return (
    <>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Pest control for hotels and resorts in Goa</h1>
            <p>
              {
                "Quiet work for places with guests. Hotels, resorts, guest houses and villas. We work round your check-ins. Hosting a home? See "
              }
              <Link to="/short-stays.html">Airbnb, homestays and daily rentals</Link>.
            </p>
            <div className="bt">
              <Link to="/book.html?place=hotel" className="btn">
                Book a visit
              </Link>
              <Link to="/contact.html#write" className="btn ghost">
                Request a site inspection
              </Link>
            </div>
          </div>
          <div className="pimg">
            <img
              src="/scene-villa.svg"
              alt="Cutaway of a holiday villa with a pool"
              width="900"
              height="690"
            />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w">
          <h2>What we look after</h2>
          <div className="biz">
            <div>
              <h3>Guest room checks</h3>
              <p className="m">
                Mattress seams, headboards and luggage racks, checked for bed bugs between stays.
              </p>
            </div>
            <div>
              <h3>General pest control</h3>
              <p className="m">
                Cockroaches, ants, spiders, silverfish and lizards in rooms, kitchens, bars and staff areas,
                with written records.
              </p>
            </div>
            <div>
              <h3>Thermal fogging outdoors</h3>
              <p className="m">
                For lawns, gardens and drains when mosquitoes are active. We recommend it every week. We also
                find the still water they breed in.
              </p>
            </div>
            <div>
              <h3>Rodents</h3>
              <p className="m">
                Locked bait boxes, traps and closed gaps in stores, laundry and roof spaces. With a yearly
                plan, we return to check the stations and replace the bait.
              </p>
            </div>
            <div>
              <h3>Bed bug treatment</h3>
              <p className="m">
                Spray, odourless or heat treatment. We help you choose by room and by check-in time.
              </p>
            </div>
            <div>
              <h3>Roofs and wood</h3>
              <p className="m">Termites in beams, decks and door frames.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w two2">
          <div>
            <h2>If a guest reports a bug</h2>
            <ol className="how">
              <li>Move the guest to a room that is not next door, above or below.</li>
              <li>Leave the bedding and furniture where they are.</li>
              <li>Take photos of the bug, the bed and any marks.</li>
              <li>Call us. We visit at any hour.</li>
            </ol>
          </div>
          <div>
            <h2>Good to know</h2>
            <ul className="ticks">
              <li>Tell us if you want a plain vehicle and no uniform at the front desk.</li>
              <li>Rooms must stay empty for the time we give you after treatment.</li>
              <li>
                In Goa, mosquito fogging needs approval from the health authority first (Health Department
                circular, 19 June 2026). We fix a date only once that approval is in place.
              </li>
              <li>
                We do not give a warranty for hotels, Airbnb homes or daily rentals, because new guests and
                luggage arrive all the time.
              </li>
            </ul>
          </div>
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
