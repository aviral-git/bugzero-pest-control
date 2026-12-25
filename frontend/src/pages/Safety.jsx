import { Link } from "react-router";

export const meta = {
  title: "Safety, insecticides and our technicians | BugZero",
  description:
    "BugZero uses government-approved insecticides and trained, experienced technicians. How we keep people, pets and food away from treatments.",
};

export default function Safety() {
  return (
    <>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>Insecticides need care. Here is ours.</h1>
            <p>We use government-approved insecticides, applied by trained and experienced technicians.</p>
            <div className="bt">
              <Link to="/book.html" className="btn">
                Book now
              </Link>
            </div>
          </div>
          <div className="pbig b">
            <img
              className="cast c-fog"
              src="/man-fog.webp"
              alt="Technician in goggles and a respirator, holding a fogging machine"
              width="517"
              height="1337"
            />
          </div>
        </section>
      </div>
      <section className="sec">
        <div className="w two2">
          <div>
            <h2>What “government-approved” means</h2>
            <p>
              {
                "Every insecticide must be registered with the Central Insecticides Board and Registration Committee (CIB&RC) before it can be sold or used in India. You can ask to see the label before we open any product."
              }
            </p>
          </div>
          <div id="products">
            <h2>The products we use</h2>
            <p>
              {
                "We use professional products from established makers, not shop sprays. Each one is registered with CIB&RC. Our range includes products certified by HACCP International for non-food areas of food businesses. For termites we follow the Indian Standard IS 6313."
              }
            </p>
          </div>
        </div>
      </section>
      <section className="sec" style={{ paddingTop: "0" }}>
        <div className="w">
          <h2>Protective gear, and what it is for</h2>
          <ul className="gear">
            <li>
              <img style={{ aspectRatio: "300/251" }} src="/gear-respirator.webp" alt="" loading="lazy" />
              <b>Respirator mask</b>
              <span>Filters mist and vapour</span>
            </li>
            <li>
              <img style={{ aspectRatio: "300/145" }} src="/gear-goggles.webp" alt="" loading="lazy" />
              <b>Safety goggles</b>
              <span>Keep splashes out of the eyes</span>
            </li>
            <li>
              <img style={{ aspectRatio: "235/299" }} src="/gear-gloves.webp" alt="" loading="lazy" />
              <b>Protective gloves</b>
              <span>Keep insecticide off the hands</span>
            </li>
            <li>
              <img style={{ aspectRatio: "300/245" }} src="/gear-boots.webp" alt="" loading="lazy" />
              <b>Safety boots</b>
              <span>Protect the feet</span>
            </li>
            <li>
              <img style={{ aspectRatio: "173/300" }} src="/gear-coverall.webp" alt="" loading="lazy" />
              <b>Protective coverall</b>
              <span>Covers clothes and skin</span>
            </li>
          </ul>
        </div>
      </section>
      <section className="sec grey" id="rules">
        <div className="w two2">
          <div>
            <h2>What you can ask any company</h2>
            <p>
              Pest control is licensed work under the Insecticides Act, 1968. Ask any company to show you
              these, including us.
            </p>
          </div>
          <div>
            <ul className="ticks">
              <li>The state pest control licence. In Goa, the Directorate of Agriculture gives it.</li>
              <li>The name of the qualified person in charge</li>
              <li>The product label, before the pack is opened</li>
              <li>That empty packs leave with the technician</li>
            </ul>
            <p className="m">
              {"Our licence details are on the "}
              <Link to="/legal.html#licence">legal page</Link>. Gas fumigation needs separate government
              permission. None of the treatments on this website use gas. This is a summary, not legal advice.
            </p>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="w split">
          <div>
            <h2>Tell us first if there is</h2>
            <p>
              <Link to="/prepare.html">How to get ready for a visit</Link>
            </p>
          </div>
          <ul className="ticks">
            <li>A baby or small child</li>
            <li>Someone who is pregnant or breastfeeding</li>
            <li>Anyone with asthma, allergies or breathing trouble</li>
            <li>A cat, dog, bird or other pet</li>
            <li>A fish tank, because many insecticides are very harmful to fish</li>
            <li>A well, pond or open water tank</li>
          </ul>
        </div>
      </section>
      <section className="w" style={{ paddingTop: "64px" }}>
        <div className="alert">
          <h2>If someone swallows, breathes in or gets insecticide on them</h2>
          <ol className="how">
            <li>
              Move them to fresh air. Take off any clothes it touched and rinse skin or eyes with plenty of
              water.
            </li>
            <li>Do not make them vomit.</li>
            <li>
              {"For trouble breathing, fits or fainting, call "}
              <a href="tel:112">
                <b>112</b>
              </a>
              {" at once."}
            </li>
            <li>
              {"For advice, call the National Poisons Information Centre at AIIMS, New Delhi: "}
              <a href="tel:1800116117">
                <b>1800 116 117</b>
              </a>
              . It is toll free and open 24 hours.
            </li>
            <li>Then call us, so we can tell the doctor which product it was. Keep the label.</li>
          </ol>
          <p>
            <Link to="/emergency.html">All emergency numbers in Goa</Link>
          </p>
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
            <Link to="/contact.html#write" className="btn white">
              WhatsApp
            </Link>
            <Link to="/contact.html#write" className="btn white">
              Email
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
