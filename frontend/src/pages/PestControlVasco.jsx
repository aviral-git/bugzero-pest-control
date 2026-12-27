import { Link } from "react-router";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Pest control in Vasco da Gama and Verna, Goa | BugZero",
  description:
    "Pest control in Vasco da Gama, Mormugao and Verna for apartments, warehouses, factories and offices. Rat control, cockroach control and written records.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Pest control in Vasco da Gama and Verna, Goa",
      description:
        "Pest control in Vasco da Gama, Mormugao and Verna for apartments, warehouses, factories and offices. Rat control, cockroach control and written records.",
      serviceType: "Pest control",
      areaServed: [
        { "@type": "City", name: "Vasco da Gama" },
        { "@type": "City", name: "Verna" },
      ],
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/pest-control-vasco.html",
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
          name: "Pest control in Vasco da Gama and Verna, Goa",
          item: "https://pestcontrolgoa.in/pest-control-vasco.html",
        },
      ],
    },
  ],
};

export default function PestControlVasco() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/locations.html">Locations</Link>
          {" / Vasco da Gama and Verna"}
        </p>
      </div>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Pest control in Vasco da Gama and Verna</h1>
            <p>
              For apartments in the port town, and for warehouses, factories and offices from Mormugao to
              Verna.
            </p>
            <div className="bt">
              <Link to="/book.html?area=Vasco%20da%20Gama" className="btn">
                Book a visit
              </Link>
              <Link to="/contact.html#write" className="btn ghost">
                Send a photo
              </Link>
            </div>
          </div>
          <div className="pimg">
            <img src="/scene-flat.svg" alt="Cutaway of an apartment" width="900" height="690" />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w">
          <h2>What we look at here</h2>
          <div className="biz two4">
            <div>
              <h3>Warehouses and factories</h3>
              <p className="m">
                {"Pallets, dock doors and cable gaps let "}
                <Link to="/pest-rats.html">rats</Link>
                {
                  " in. We mark each trap and bait station on a plan of the site, so your team knows where they are."
                }
              </p>
            </div>
            <div>
              <h3>Canteens</h3>
              <p className="m">
                {
                  "Food for a shift means crumbs and wet floors all day. We treat after the last meal and leave a record. See "
                }
                <Link to="/food-businesses.html#cloud">commercial kitchens</Link>.
              </p>
            </div>
            <div>
              <h3>Apartment blocks</h3>
              <p className="m">
                {
                  "Kitchen ducts and drains link the flats. We check both, along with the terrace tanks, where "
                }
                <Link to="/pest-mosquitoes.html">mosquitoes</Link>
                {" can breed."}
              </p>
            </div>
            <div>
              <h3>Goods that come and go</h3>
              <p className="m">
                Cartons can carry cockroaches from one site to another. Check them at the door, not in the
                store.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w two2">
          <div>
            <h2>For sites that work in shifts</h2>
            <p>
              Tell us your quiet hours, your gate rules and the safety gear you ask visitors to wear. We plan
              the visit around them.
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
            <Link to="/pest-control-ponda.html">Ponda</Link>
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
