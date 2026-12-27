import { Link } from "react-router";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Wood borer treatment in Goa for furniture | BugZero",
  description:
    "Wood borer treatment in Goa for furniture, doors and beams. Small round holes and fine powder are the signs. How we treat the wood, and what to know first.",
  hero: "/man-look.webp",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Wood borer treatment in Goa for furniture",
      description:
        "Wood borer treatment in Goa for furniture, doors and beams. Small round holes and fine powder are the signs. How we treat the wood, and what to know first.",
      serviceType: "Pest control",
      areaServed: { "@type": "State", name: "Goa" },
      provider: {
        "@type": "LocalBusiness",
        name: "BugZero 24/7 Pest Control Goa",
        url: "https://pestcontrolgoa.in/",
      },
      url: "https://pestcontrolgoa.in/pest-wood-borers.html",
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
          name: "Wood borer treatment in Goa for furniture",
          item: "https://pestcontrolgoa.in/pest-wood-borers.html",
        },
      ],
    },
  ],
};

export default function PestWoodBorers() {
  return (
    <>
      <div className="w">
        <p className="crumb">
          <Link to="/services.html">Services</Link>
          {" / Wood borers"}
        </p>
      </div>
      <div className="w">
        <section className="ph pest">
          <div className="pt">
            <h1>Wood borer treatment in Goa</h1>
            <p>Small round holes and fine powder mean something is living inside the wood.</p>
            <div className="bt">
              <Link to="/book.html?pest=borer" className="btn">
                Book a visit
              </Link>
            </div>
          </div>
          <div className="pbig man">
            <img
              style={{ aspectRatio: "722/1040" }}
              src="/man-look.webp"
              alt="Technician looking closely with a torch"
              className="p-look"
            />
            <svg className="pi" viewBox="0 0 100 100" aria-hidden="true">
              <use href="#b-borer" x="8" y="8" width="84" height="84" />
            </svg>
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>Signs to look for</h2>
            <ul className="ticks">
              <li>Small round holes in furniture, doors or beams</li>
              <li>Fine powder below the holes, back again after you sweep</li>
              <li>Wood that feels weak or crumbles at the edges</li>
              <li>Small beetles near windows</li>
            </ul>
            <p className="m aka">Also called ghun in Hindi.</p>
          </div>
          <div>
            <h2>Where they live</h2>
            <ul className="ticks">
              <li>Furniture, cots and cupboards</li>
              <li>Door and window frames</li>
              <li>Roof beams and wooden floors</li>
              <li>Plywood, bamboo and cane</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="sec grey">
        <div className="w split">
          <div>
            <h2>How we treat the wood</h2>
            <p className="lede">
              It is a separate job with its own quote. Your quote lists the pieces of wood it covers.
            </p>
          </div>
          <ol className="how">
            <li>We check each piece and mark the holes that are active.</li>
            <li>We inject insecticide into the holes and grooves.</li>
            <li>We treat the surface where the wood needs it.</li>
            <li>You stay out until the technician says you can go back in, and air the room.</li>
          </ol>
        </div>
      </section>
      <section className="sec">
        <div className="w">
          <h2>Borers or termites?</h2>
          <p className="lede">They are different insects, and each needs its own treatment.</p>
          <div className="tw" tabIndex="0" role="region" aria-label="Wood borers compared with termites">
            <table className="rules cmp">
              <thead>
                <tr>
                  <th scope="col">
                    <span className="sr">What to compare</span>
                  </th>
                  <th>Wood borers</th>
                  <th>Termites</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>What they are</th>
                  <td>Beetles. The young ones feed inside the wood.</td>
                  <td>Insects that live in large colonies, mostly in the soil</td>
                </tr>
                <tr>
                  <th>What you see</th>
                  <td>Round holes and fine powder</td>
                  <td>Mud lines, hollow wood and dropped wings</td>
                </tr>
                <tr>
                  <th>What we treat</th>
                  <td>The wood itself</td>
                  <td>The soil, walls and floor joints</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="more">
            {"Seen mud lines instead? "}
            <Link to="/pest-termites.html">See termite treatment</Link>
          </p>
        </div>
      </section>
      <section className="sec grey">
        <div className="w two2">
          <div>
            <h2>Before you book</h2>
            <p>
              The standard treatment has a strong smell. An odourless option is available. It still needs the
              same care.
            </p>
            <p>
              <b>The treatment can stain the wood or change its polish or finish.</b>
              {" Tell us first about any wood that is delicate, valuable or newly polished."}
            </p>
            <p>
              <Link to="/prepare.html#wood">Read this before you book a wood treatment</Link>
            </p>
          </div>
          <div>
            <h2>What you can do</h2>
            <ul className="ticks">
              <li>Do not paint or polish over the holes before we see them.</li>
              <li>Keep the piece away from other furniture.</li>
              <li>Check old or second-hand wood before you bring it in.</li>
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
