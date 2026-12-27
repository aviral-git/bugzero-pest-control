import CopyButton from "../components/CopyButton.jsx";
import { Link } from "react-router";
import SelfCheck from "../components/SelfCheck.jsx";
import SiteField from "../components/SiteField.jsx";
import TreatmentFilm from "../components/film/TreatmentFilm.jsx";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Pest control for Airbnb and homestays in Goa | BugZero",
  description:
    "Pest control for Airbnb homes, homestays, serviced apartments and daily rentals in Goa. Bed bug checks, visits between guests, and help when a guest complains.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Pest control for Airbnb and homestays in Goa",
      description:
        "Pest control for Airbnb homes, homestays, serviced apartments and daily rentals in Goa. Bed bug checks, visits between guests, and help when a guest complains.",
      serviceType: "Pest control",
      areaServed: { "@type": "State", name: "Goa" },
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/short-stays.html",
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
          name: "Pest control for Airbnb and homestays in Goa",
          item: "https://pestcontrolgoa.in/short-stays.html",
        },
      ],
    },
  ],
};

export default function ShortStays() {
  return (
    <>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Pest control for Airbnb, homestays and daily rentals</h1>
            <p>
              One photo of a bug in a review can empty your calendar. We work between check-out and check-in,
              so guests never meet us.
            </p>
            <div className="bt">
              <Link to="/book.html?place=stay" className="btn">
                Book a visit
              </Link>
              <Link to="#staycheck" className="btn ghost">
                Check your place
              </Link>
            </div>
          </div>
          <div className="pimg">
            <img src="/scene-flat.svg" alt="Cutaway of an apartment building" width="900" height="690" />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w">
          <SelfCheck
            id="staycheck"
            bookTo="/book.html?place=stay"
            items={[
              "Mattress seams and bed joints: no dark spots, skins or bugs",
              "Headboard and bedside drawers: looked behind and inside",
              "Sofa and cushions: seams checked",
              "Luggage rack or floor area: clear",
              "Under the sink and behind the fridge: no droppings",
              "Bins emptied and washed",
              "No water left in buckets, coolers or pot trays",
              "Windows shut or mesh in place, doors closed",
            ]}
            results={[
              {
                from: 1,
                level: "mid",
                title: "Keep going",
                body: "Finish the list before the next check-in. If you see spots, skins or droppings, take a photo and send it to us.",
              },
              {
                from: 8,
                level: "low",
                title: "Ready for the next guest",
                body: "Note the date. If a guest reports something later, you can show when you last checked.",
              },
            ]}
            start={["Tick what applies", "Your result shows here. Nothing is sent or saved."]}
          >
            <h2>The 5-minute check between guests</h2>
            <p className="lede">
              For Airbnb homes, homestays and daily rentals. Your cleaner can do it with a phone torch.
            </p>
          </SelfCheck>
        </div>
      </section>
      <section className="sec grey">
        <div className="w">
          <h2>What we do for hosts</h2>
          <p className="lede">
            We recommend general pest control every month, because new guests and luggage arrive all the time.
          </p>
          <div className="biz">
            <div>
              <h3>General pest control, monthly</h3>
              <p className="m">
                Cockroaches, ants, spiders, silverfish and lizards, kept down between guests. Your quote
                depends on your place and how often we come.
              </p>
            </div>
            <div>
              <h3>Bed bug inspections</h3>
              <p className="m">
                Mattress seams, bed joints, headboards and sofas. We tell you which rooms are clear, then
                offer spray, odourless or heat treatment for the rest.
              </p>
            </div>
            <div>
              <h3>Visits between guests</h3>
              <p className="m">
                Give us the check-out and check-in times. We tell you if the gap is long enough before you
                book.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>A guest says there are bugs</h2>
            <ol className="how">
              <li>Reply at once, and thank them for telling you.</li>
              <li>Ask for a photo of the bug and of the marks on the sheet.</li>
              <li>
                Offer another room that is not next to, above or below that one. Leave the bedding where it
                is.
              </li>
              <li>Keep the room empty and call us. We visit at any hour.</li>
              <li>
                Do not rent it again until we have checked it. Bed bugs can live for months without a meal, so
                waiting does not work.
              </li>
            </ol>
          </div>
          <div className="note2">
            <h3>A reply you can send</h3>
            <p className="copyme" id="reply">
              Hello, thank you for telling me straight away, and I am sorry about this. Please send me a photo
              of what you found. I am arranging another room for you now, and a pest control team will inspect
              the first one. Please leave the bedding as it is, and keep your bags closed and off the bed.
            </p>
            <CopyButton target="reply">Copy the reply</CopyButton>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w">
          <h2>Watch a bed bug treatment</h2>
          <TreatmentFilm
            film="bedbug"
            label="Choose a treatment"
            choices={[
              ["bedbug", "Bed bugs"],
              ["mosquito", "Mosquitoes"],
              ["cockroach", "Cockroaches"],
            ]}
          />
        </div>
      </section>
      <section className="sec">
        <div className="w split">
          <div>
            <h2>Good to know</h2>
          </div>
          <dl className="trio">
            <div>
              <dt>No warranty for short stays</dt>
              <dd>
                Nobody can promise that the next guest will not bring bugs in. Regular checks catch them
                early.
              </dd>
            </div>
            <div>
              <dt>Bed bugs may need 1 to 3 services</dt>
              <dd>
                Eggs can hatch after the first. We schedule the second after 18 days. Extra services are
                charged, and they are in your quote.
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
