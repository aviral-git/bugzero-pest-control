import { Link } from "react-router";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Pest control in Calangute, Candolim and Baga, Goa | BugZero",
  description:
    "Pest control in Calangute, Candolim, Baga and Anjuna for hotels, Airbnb homes, restaurants and villas. Bed bugs, cockroaches, rats, flies and mosquitoes.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Pest control in Calangute, Candolim and Baga, Goa",
      description:
        "Pest control in Calangute, Candolim, Baga and Anjuna for hotels, Airbnb homes, restaurants and villas. Bed bugs, cockroaches, rats, flies and mosquitoes.",
      serviceType: "Pest control",
      areaServed: [
        { "@type": "City", name: "Calangute" },
        { "@type": "City", name: "Candolim" },
        { "@type": "City", name: "Baga" },
        { "@type": "City", name: "Anjuna" },
      ],
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/pest-control-calangute-candolim.html",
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
          name: "Pest control in Calangute, Candolim and Baga, Goa",
          item: "https://pestcontrolgoa.in/pest-control-calangute-candolim.html",
        },
      ],
    },
  ],
};

export default function PestControlCalanguteCandolim() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/locations.html">Locations</Link>
          {" / Calangute, Candolim and Baga"}
        </p>
      </div>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Pest control in Calangute, Candolim and Baga</h1>
            <p>
              For hotels, guest houses, Airbnb homes and restaurants on the beach belt, where the rooms and
              kitchens hardly rest.
            </p>
            <div className="bt">
              <Link to="/book.html?area=Calangute" className="btn">
                Book a visit
              </Link>
              <Link to="/contact.html#write" className="btn ghost">
                Send a photo
              </Link>
            </div>
          </div>
          <div className="pimg">
            <img src="/scene-cafe.svg" alt="Cutaway of a cafe with its kitchen" width="900" height="690" />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w">
          <h2>What we look at here</h2>
          <div className="biz two4">
            <div>
              <h3>Guest rooms</h3>
              <p className="m">
                <Link to="/pest-bed-bugs.html">Bed bugs</Link>
                {
                  " arrive in luggage. We check the mattress seams, headboard and luggage rack, and the rooms next door if we find any."
                }
              </p>
            </div>
            <div>
              <h3>Restaurant kitchens</h3>
              <p className="m">
                {"We come after closing. Drains, bins and the back door come first. See "}
                <Link to="/food-businesses.html">restaurants and cloud kitchens</Link>.
              </p>
            </div>
            <div>
              <h3>Between two guests</h3>
              <p className="m">
                {
                  "Give us the check-out and check-in times. We tell you which treatments fit and which need the room empty for longer. See "
                }
                <Link to="/short-stays.html">Airbnb and homestays</Link>.
              </p>
            </div>
            <div>
              <h3>Before the season</h3>
              <p className="m">
                The rooms that stayed shut in the rains should be opened, aired and checked before the first
                booking.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w two2">
          <div>
            <h2>If a guest reports a bug today</h2>
            <p>
              {"Stay polite, ask for a photo and leave the bedding where it is. "}
              <Link to="/short-stays.html#reply">Copy our ready reply to the guest</Link>, then call us at any
              hour.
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
