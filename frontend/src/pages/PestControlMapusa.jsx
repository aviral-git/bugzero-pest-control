import { Link } from "react-router";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Pest control in Mapusa and nearby villages, Goa | BugZero",
  description:
    "Pest control in Mapusa, Assagao, Siolim and Bicholim for shops, stores, homes and villas. Rats, cockroaches, termites, wood borers and mosquitoes.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Pest control in Mapusa and nearby villages, Goa",
      description:
        "Pest control in Mapusa, Assagao, Siolim and Bicholim for shops, stores, homes and villas. Rats, cockroaches, termites, wood borers and mosquitoes.",
      serviceType: "Pest control",
      areaServed: [
        { "@type": "City", name: "Mapusa" },
        { "@type": "City", name: "Assagao" },
        { "@type": "City", name: "Siolim" },
        { "@type": "City", name: "Bicholim" },
      ],
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/pest-control-mapusa.html",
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
          name: "Pest control in Mapusa and nearby villages, Goa",
          item: "https://pestcontrolgoa.in/pest-control-mapusa.html",
        },
      ],
    },
  ],
};

export default function PestControlMapusa() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/locations.html">Locations</Link>
          {" / Mapusa and nearby villages"}
        </p>
      </div>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Pest control in Mapusa and nearby villages</h1>
            <p>For market shops and stores in town, and for homes and villas in the villages around it.</p>
            <div className="bt">
              <Link to="/book.html?area=Mapusa" className="btn">
                Book a visit
              </Link>
              <Link to="/contact.html#write" className="btn ghost">
                Send a photo
              </Link>
            </div>
          </div>
          <div className="pimg">
            <img
              src="/scene-villa.svg"
              alt="Cutaway of a villa with a garden and pool"
              width="900"
              height="690"
            />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w">
          <h2>What we look at here</h2>
          <div className="biz two4">
            <div>
              <h3>Shops and stores near the market</h3>
              <p className="m">
                {"Sacks, crates and cartons bring pests in and give "}
                <Link to="/pest-rats.html">rats</Link>
                {" cover. We check the store, the shutter gap and the drain behind the shop."}
              </p>
            </div>
            <div>
              <h3>Villas in Assagao and Siolim</h3>
              <p className="m">
                Gardens, ponds, pool plant rooms and wooden roofs all need a look. A closed villa needs one
                too, because nobody is there to notice.
              </p>
            </div>
            <div>
              <h3>Homes in Bicholim</h3>
              <p className="m">
                Trees and stacked wood close to the walls make it easy for ants and termites to get in.
              </p>
            </div>
            <div>
              <h3>Large gardens</h3>
              <p className="m">
                {"Rats bring snakes. See "}
                <Link to="/snakes.html">how to keep snakes away</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w two2">
          <div>
            <h2>If you live away from your villa</h2>
            <p>
              Your caretaker can open the house for us. Tell us who will be there, and we send the record of
              the visit to you.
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
            <Link to="/pest-control-calangute-candolim.html">Calangute, Candolim and Baga</Link>
            <Link to="/pest-control-margao.html">Margao and South Goa</Link>
            <Link to="/pest-control-vasco.html">Vasco da Gama and Verna</Link>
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
