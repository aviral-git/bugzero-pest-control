import { Link } from "react-router";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Pest control in Ponda, Goa | BugZero",
  description:
    "Pest control in Ponda, Goa for homes, new buildings, farm stays, shops and factories. Anti-termite treatment, rat control, ants and mosquitoes.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Pest control in Ponda, Goa",
      description:
        "Pest control in Ponda, Goa for homes, new buildings, farm stays, shops and factories. Anti-termite treatment, rat control, ants and mosquitoes.",
      serviceType: "Pest control",
      areaServed: [{ "@type": "City", name: "Ponda" }],
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/pest-control-ponda.html",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://pestcontrolgoa.in/" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Locations",
          item: "https://pestcontrolgoa.in/locations.html",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Pest control in Ponda, Goa",
          item: "https://pestcontrolgoa.in/pest-control-ponda.html",
        },
      ],
    },
  ],
};

export default function PestControlPonda() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/locations.html">Locations</Link>
          {" / Ponda"}
        </p>
      </div>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Pest control in Ponda</h1>
            <p>For homes, new buildings, farm stays and factories in and around Ponda.</p>
            <div className="bt">
              <Link to="/book.html?area=Ponda" className="btn">
                Book a visit
              </Link>
              <Link to="/contact.html#write" className="btn ghost">
                Send a photo
              </Link>
            </div>
          </div>
          <div className="pimg">
            <img src="/scene-site.svg" alt="A house being built" width="900" height="690" />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w">
          <h2>What we look at here</h2>
          <div className="biz two4">
            <div>
              <h3>New houses</h3>
              <p className="m">
                {
                  "The best time for anti-termite treatment is before the floor is laid. Call us when the foundation is planned, not when the tiles arrive. See "
                }
                <Link to="/pest-termites.html">termite treatment</Link>.
              </p>
            </div>
            <div>
              <h3>Homes with gardens and plantations</h3>
              <p className="m">
                Palms, fruit trees and fallen leaves bring ants, rats and mosquitoes close to the house. We
                start outside and work in.
              </p>
            </div>
            <div>
              <h3>Farm stays</h3>
              <p className="m">
                Guests sleep near trees and water. We check the rooms, the kitchen and the still water around
                them, and keep insecticide away from crops and ponds.
              </p>
            </div>
            <div>
              <h3>Factories and stores</h3>
              <p className="m">
                Raw material and packing give rats food and nesting. We look at the store, the loading side
                and the canteen.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w two2">
          <div>
            <h2>If you are building</h2>
            <p>
              Ask your contractor to tell us the pour date. We treat the soil in stages, so the visits have to
              match the work on site.
            </p>
          </div>
          <div>
            <h2>Day or night</h2>
            <p>
              We take calls and make visits 24 hours a day. Between 8 pm and 8 am, a night service fee
              applies. We confirm the time and send your quote before you agree to anything.
            </p>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <h2>Pests we treat</h2>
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
          <h2 className="h3" style={{ marginTop: "48px" }}>
            Other parts of Goa
          </h2>
          <div className="towns">
            <Link to="/pest-control-panaji.html">Panaji and Porvorim</Link>
            <Link to="/pest-control-mapusa.html">Mapusa and nearby villages</Link>
            <Link to="/pest-control-calangute-candolim.html">Calangute, Candolim and Baga</Link>
            <Link to="/pest-control-margao.html">Margao and South Goa</Link>
            <Link to="/pest-control-vasco.html">Vasco da Gama and Verna</Link>
          </div>
        </div>
      </section>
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
