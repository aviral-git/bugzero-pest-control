import { Link } from "react-router";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Pest control in Margao and South Goa | BugZero",
  description:
    "Pest control in Margao, Colva, Benaulim, Cavelossim and the rest of South Goa. For family homes, shops, beach stays, termites, rats, ants and mosquitoes.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Pest control in Margao and South Goa",
      description:
        "Pest control in Margao, Colva, Benaulim, Cavelossim and the rest of South Goa. For family homes, shops, beach stays, termites, rats, ants and mosquitoes.",
      serviceType: "Pest control",
      areaServed: [
        { "@type": "City", name: "Margao" },
        { "@type": "City", name: "Colva" },
        { "@type": "City", name: "Benaulim" },
        { "@type": "City", name: "Cavelossim" },
        { "@type": "City", name: "Quepem" },
        { "@type": "City", name: "Curchorem" },
        { "@type": "City", name: "Canacona" },
      ],
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/pest-control-margao.html",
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
          name: "Pest control in Margao and South Goa",
          item: "https://pestcontrolgoa.in/pest-control-margao.html",
        },
      ],
    },
  ],
};

export default function PestControlMargao() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/locations.html">Locations</Link>
          {" / Margao and South Goa"}
        </p>
      </div>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Pest control in Margao and South Goa</h1>
            <p>
              For family homes and shops in Margao, and for the beach villages and quieter towns of the south.
            </p>
            <div className="bt">
              <Link to="/book.html?area=Margao" className="btn">
                Book a visit
              </Link>
              <Link to="/contact.html#write" className="btn ghost">
                Send a photo
              </Link>
            </div>
          </div>
          <div className="pimg">
            <img src="/scene-house.svg" alt="A Goan house beside a palm tree" width="900" height="690" />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w">
          <h2>What we look at here</h2>
          <div className="biz two4">
            <div>
              <h3>Older family houses</h3>
              <p className="m">
                {"Tiled roofs, wooden beams and big cupboards give "}
                <Link to="/pest-termites.html">termites</Link>
                {" and "}
                <Link to="/pest-wood-borers.html">wood borers</Link>
                {" many places to hide. Mud lines point to one, powder to the other."}
              </p>
            </div>
            <div>
              <h3>Shops and eateries in Margao</h3>
              <p className="m">
                Shared walls let cockroaches and rats move from one shop to the next. We look at what your
                neighbour shares with you, such as drains and roof space.
              </p>
            </div>
            <div>
              <h3>Beach stays from Colva to Cavelossim</h3>
              <p className="m">
                {"Small hotels and homestays need room checks and a clean bin area. See "}
                <Link to="/hotels.html">hotels and resorts</Link>.
              </p>
            </div>
            <div>
              <h3>Quepem, Curchorem and Canacona</h3>
              <p className="m">
                Homes here sit close to fields and trees, so ants, rats and mosquitoes come from outside. We
                walk the compound as well as the rooms.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w two2">
          <div>
            <h2>If you are far from town</h2>
            <p>
              Send photos of the pest and the place when you write. We bring what the job needs, and you may
              be spared a second trip.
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
