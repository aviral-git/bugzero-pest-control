import { Link } from "react-router";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Keeping snakes away from your home in Goa | BugZero",
  description:
    "Keep snakes away from homes and villas in Goa: clear hiding places, control rats and close gaps. Outdoor work only. Who to call if you see a snake.",
  hero: "/man-torch.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Keeping snakes away from your home in Goa",
      description:
        "Keep snakes away from homes and villas in Goa: clear hiding places, control rats and close gaps. Outdoor work only. Who to call if you see a snake.",
      serviceType: "Pest control",
      areaServed: { "@type": "State", name: "Goa" },
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/snakes.html",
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
          name: "Keeping snakes away from your home in Goa",
          item: "https://pestcontrolgoa.in/snakes.html",
        },
      ],
    },
  ],
};

export default function Snakes() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/services.html">Services</Link>
          {" / Keeping snakes away"}
        </p>
      </div>
      <div className="w">
        <section className="ph pest">
          <div className="pt">
            <h1>Keeping snakes away from your home in Goa</h1>
            <p>Snakes come for food and shelter. We take both away, outside the building.</p>
            <div className="bt">
              <Link to="/contact.html#write" className="btn">
                Book an outdoor inspection
              </Link>
              <Link to="#now" className="btn ghost">
                I can see a snake now
              </Link>
            </div>
          </div>
          <div className="pbig man">
            <img
              style={{ aspectRatio: "381/1040" }}
              src="/man-torch.webp"
              alt="Technician inspecting with a torch"
              className="p-torch"
            />
            <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
              <use href="#b-snake" x="8" y="8" width="84" height="84" />
            </svg>
          </div>
        </section>
      </div>
      <section className="w" id="now" style={{ paddingTop: "48px" }}>
        <div className="alert">
          <h2>Can you see a snake now?</h2>
          <ol className="how">
            <li>Move everyone and all pets well away. Do not try to catch it or kill it.</li>
            <li>
              {"Call the Goa Forest Department wild animal helpline, open 24 hours. North Goa: "}
              <a href="tel:08322228772">
                <b>0832 222 8772</b>
              </a>
              {". South Goa: "}
              <a href="tel:08322750246">
                <b>0832 275 0246</b>
              </a>
              {". Toll free: "}
              <a href="tel:1926">
                <b>1926</b>
              </a>
              .
            </li>
            <li>Watch it from a distance until the rescuer comes, if you can do so safely.</li>
            <li>
              {"If anyone is bitten, call "}
              <a href="tel:112">
                <b>112</b>
              </a>
              {" at once and go to a hospital. Do not wait for signs to appear."}
            </li>
          </ol>
        </div>
      </section>
      <section className="sec">
        <div className="w split">
          <div>
            <h2>How the outdoor work goes</h2>
            <p className="lede">
              We work only outside: gardens, compounds, stores, drains and boundary walls.
            </p>
          </div>
          <ol className="how">
            <li>
              <b>We walk the compound.</b>
              {" We look for burrows, piles, thick plants, open drains and gaps under doors."}
            </li>
            <li>
              <b>We mark what to clear.</b>
              {
                " Wood, rubble, coconut shells and long grass give snakes cover. Your gardener or caretaker can clear most of it."
              }
            </li>
            <li>
              <b>We control the rats.</b>
              {" Rats are a common reason snakes come. Traps and locked bait boxes bring them down."}
            </li>
            <li>
              <b>We close the way in.</b>
              {" Brush strips under doors, mesh on drains and vents, and filled gaps round pipes."}
            </li>
            <li>
              <b>We check again.</b>
              {" We recommend an outdoor visit every 15 days, because plants and rats both come back. A "}
              <Link to="/amc.html">yearly plan (AMC)</Link>
              {" can include it."}
            </li>
          </ol>
        </div>
      </section>
      <section className="sec grey">
        <div className="w two2">
          <div>
            <h2>What you can do every week</h2>
            <ul className="ticks">
              <li>Cut the grass and keep plants away from the walls.</li>
              <li>Store firewood off the ground and away from the house.</li>
              <li>Pick up fallen fruit and close the bins. Both bring rats.</li>
              <li>Use a torch when you walk outside at night.</li>
              <li>Shake out shoes left on the veranda.</li>
            </ul>
          </div>
          <div>
            <h2>Good to know</h2>
            <ul className="ticks">
              <li>No one can promise that a snake will never pass through.</li>
              <li>
                Many snakes are protected by law. Leave catching and moving them to the Forest Department.
              </li>
              <li>
                Do not put chemicals, powders or acid on the ground to repel snakes. They can poison people,
                pets and wells.
              </li>
            </ul>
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
