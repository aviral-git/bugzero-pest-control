import { Link } from "react-router";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Pest control in Panaji and Porvorim, Goa | BugZero",
  description:
    "Pest control in Panaji and Porvorim for flats, housing societies, offices and cafes. Shared drains, old wooden floors and riverside mosquitoes, checked first.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Pest control in Panaji and Porvorim, Goa",
      description:
        "Pest control in Panaji and Porvorim for flats, housing societies, offices and cafes. Shared drains, old wooden floors and riverside mosquitoes, checked first.",
      serviceType: "Pest control",
      areaServed: [
        { "@type": "City", name: "Panaji" },
        { "@type": "City", name: "Porvorim" },
      ],
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/pest-control-panaji.html",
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
          name: "Pest control in Panaji and Porvorim, Goa",
          item: "https://pestcontrolgoa.in/pest-control-panaji.html",
        },
      ],
    },
  ],
};

export default function PestControlPanaji() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/locations.html">Locations</Link>
          {" / Panaji and Porvorim"}
        </p>
      </div>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Pest control in Panaji and Porvorim</h1>
            <p>For flats, housing societies, offices and cafes on both sides of the Mandovi.</p>
            <div className="bt">
              <Link to="/book.html?area=Panaji" className="btn">
                Book a visit
              </Link>
              <Link to="/contact.html#write" className="btn ghost">
                Send a photo
              </Link>
            </div>
          </div>
          <div className="pimg">
            <img src="/scene-office.svg" alt="Cutaway of an office building" width="900" height="690" />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w">
          <h2>What we look at here</h2>
          <div className="biz two4">
            <div>
              <h3>Old houses in the city</h3>
              <p className="m">
                {
                  "Fontainhas and the older lanes have wooden floors, beams and shared walls. We check the wood for "
                }
                <Link to="/pest-termites.html">termites</Link>
                {", and separately for "}
                <Link to="/pest-wood-borers.html">wood borers</Link>, before we suggest anything.
              </p>
            </div>
            <div>
              <h3>Flats and housing societies</h3>
              <p className="m">
                In Porvorim and the newer parts of Panaji, cockroaches travel through shared drains and ducts.
                Treating one flat helps. Treating the building’s shared areas helps more.
              </p>
            </div>
            <div>
              <h3>Offices and shops</h3>
              <p className="m">
                {"Pantries, false ceilings and file rooms are where we start. See "}
                <Link to="/government.html">offices, schools and healthcare</Link>.
              </p>
            </div>
            <div>
              <h3>Near the river and creek</h3>
              <p className="m">
                {"Still water in drains, pots and terrace corners breeds "}
                <Link to="/pest-mosquitoes.html">mosquitoes</Link>. We look for it first.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w two2">
          <div>
            <h2>For housing societies</h2>
            <p>
              One request can cover the bin area, drains, lift pit, stairs and garden. Residents can add their
              own flats. Tell us the number of buildings and floors, and we make one plan for the committee.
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
            <Link to="/pest-control-mapusa.html">Mapusa and nearby villages</Link>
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
