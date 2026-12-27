import { Link } from "react-router";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "About BugZero | Pest control in Goa",
  description:
    "BugZero is a Goa pest control company with expertise in food businesses, hotels and commercial sites. Trained technicians, day and night.",
};

export default function About() {
  return (
    <>
      <div className="w">
        <section className="ph">
          <div className="pt">
            <h1>About BugZero, pest control in Goa</h1>
            <p>
              BugZero is a pest control company in Goa, with expertise in food businesses, hotels and
              commercial sites.
            </p>
            <div className="bt">
              <Link to="/book.html" className="btn">
                Book now
              </Link>
            </div>
          </div>
          <div className="pbig b">
            <img
              className="cast c-spray"
              src="/man-spray.webp"
              alt="Technician with a backpack sprayer"
              width="466"
              height="1342"
            />
          </div>
        </section>
      </div>
      <section className="w">
        <ul className="trust">
          <li>
            <b>Government-approved insecticides</b>
            <span>Registered products, used as the label says</span>
          </li>
          <li>
            <b>Trained, experienced technicians</b>
            <span>They inspect before they treat</span>
          </li>
          <li>
            <b>Calls and visits, 24/7</b>
            <span>Including nights, for kitchens and shops</span>
          </li>
          <li>
            <b>Food and hotel expertise</b>
            <span>Written records after every visit</span>
          </li>
        </ul>
      </section>
      <section className="sec" id="meet">
        <div className="w">
          <h2>Meet your BugZero team</h2>
          <p className="lede">The person at your door is trained, in uniform and happy to explain.</p>
          <div className="meet">
            <div className="mb">
              <img
                className="cast c-hero"
                src="/man-hero.webp"
                alt="BugZero technician with a sprayer on his back"
                width="935"
                height="1746"
              />
              <div>
                <h3>Your technician</h3>
                <p>
                  Inspects first, then treats and seals. Tells you what was used and when you can go back in.
                </p>
              </div>
            </div>
            <div className="mz">
              <img
                className="cast c-advisor"
                src="/man-advisor.webp"
                alt="BugZero advisor in an orange vest with a tablet"
                width="504"
                height="1338"
              />
              <div>
                <h3>Your advisor</h3>
                <p>
                  Looks at your photo, says what it is and suggests a plan. For businesses, checks the site
                  and the records.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="w split">
          <div>
            <h2>How we think</h2>
          </div>
          <dl className="trio">
            <div>
              <dt>Look first</dt>
              <dd>A treatment without an inspection is a guess. We find where pests live, eat and get in.</dd>
            </div>
            <div>
              <dt>Say it straight</dt>
              <dd>
                We agree the plan with you before work, and we tell you when a pest needs more than one visit.
              </dd>
            </div>
            <div>
              <dt>Treat less, better</dt>
              <dd>We put the product where the pest is, instead of spraying every wall.</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="sec grey">
        <div className="w">
          <h2>Where we do our best work</h2>
          <div className="biz">
            <div>
              <h3>Food businesses</h3>
              <p className="m">
                {"Restaurants, cafes, bars, bakeries, "}
                <Link to="/food-businesses.html#cloud">cloud kitchens and commercial kitchens</Link>.
              </p>
              <p>
                <Link to="/food-businesses.html">See how</Link>
              </p>
            </div>
            <div>
              <h3>Hotels and short stays</h3>
              <p className="m">
                {"Hotels, Airbnb homes, homestays and daily rentals. See "}
                <Link to="/short-stays.html">short stays</Link>.
              </p>
              <p>
                <Link to="/hotels.html">See how</Link>
              </p>
            </div>
            <div>
              <h3>Commercial sites</h3>
              <p className="m">
                {"Offices, shops, warehouses, building sites and "}
                <Link to="/government.html">Government of Goa departments</Link>.
              </p>
              <p>
                <Link to="/government.html">See how</Link>
              </p>
            </div>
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
