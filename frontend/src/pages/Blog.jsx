import { Link } from "react-router";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export const meta = {
  title: "Pest control blog for Goa: guides and news | BugZero",
  description:
    "Short, practical guides on bed bugs, termites, mosquitoes and kitchen pests in Goa, and news from the BugZero pest control team in Goa.",
};

export default function Blog() {
  return (
    <>
      <div className="w dochead">
        <h1>Blog</h1>
        <p>Short, practical guides for homes and businesses in Goa, and news from our team.</p>
      </div>
      <h2 className="sr">Latest posts</h2>
      <section className="w">
        <Link to="/blog-monsoon-pest-control-goa.html" className="lead1">
          <span className="bp man">
            <img src="/man-torch.webp" alt="Technician inspecting with a torch" width="481" height="1314" />
          </span>
          <span className="lt">
            <b>Monsoon pest control in Goa: what to do, month by month</b>
            <span>
              The rains bring termites, mosquitoes, rats and ants closer to the house. Here is what to do
              before, during and after them.
            </span>
            <span className="bm">
              <time dateTime="2026-12-24">24 December 2026</time>
              <span>Seasons</span>
            </span>
          </span>
        </Link>
        <ul className="posts">
          <li>
            <Link to="/blog-bed-bug-check-before-guests.html">
              <span className="bp man">
                <img
                  src="/man-look.webp"
                  alt="BugZero technician kneeling with a torch"
                  width="750"
                  height="1080"
                  loading="lazy"
                />
              </span>
              <h3>A ten-minute bed bug check before your guests arrive</h3>
            </Link>
            <p>
              It is the busiest time of the year in Goa. Here is how to check a room between check-out and
              check-in, with only a torch.
            </p>
            <p className="bm">
              <time dateTime="2026-12-24">24 December 2026</time>
              <span>Bed bugs</span>
            </p>
          </li>
          <li>
            <Link to="/blog-spray-or-gel.html">
              <span className="bp man">
                <img
                  src="/man-kneel.webp"
                  alt="Technician placing gel bait"
                  width="654"
                  height="812"
                  loading="lazy"
                />
              </span>
              <h3>Spray, gel or both? How we choose</h3>
            </Link>
            <p>
              General pest control is not one fixed treatment. What we use depends on the pest, the place and
              the people who live there.
            </p>
            <p className="bm">
              <time dateTime="2026-12-24">24 December 2026</time>
              <span>How we work</span>
            </p>
          </li>
          <li>
            <Link to="/blog-termites-or-flying-ants.html">
              <span className="bp full">
                <img
                  src="/scene-house.svg"
                  alt="Cutaway of a Goan house with termites in the soil"
                  width="900"
                  height="690"
                  loading="lazy"
                />
              </span>
              <h3>Flying ants or termites? Look at the wings</h3>
            </Link>
            <p>
              Winged insects round the light, and wings on the window sill. One of these is a nuisance. The
              other eats your door frames.
            </p>
            <p className="bm">
              <time dateTime="2026-12-24">24 December 2026</time>
              <span>Termites</span>
            </p>
          </li>
          <li>
            <Link to="/blog-weekly-dry-day-mosquitoes.html">
              <span className="bp full">
                <img
                  src="/photo-night.webp"
                  alt="BugZero technician outside a Goan house at night"
                  width="1100"
                  height="1074"
                  loading="lazy"
                />
              </span>
              <h3>One dry day a week keeps mosquitoes down</h3>
            </Link>
            <p>
              The mosquito that spreads dengue breeds in the clean water round your own home. Ten minutes a
              week breaks the cycle.
            </p>
            <p className="bm">
              <time dateTime="2026-12-24">24 December 2026</time>
              <span>Mosquitoes</span>
            </p>
          </li>
          <li>
            <Link to="/blog-fssai-pest-control-kitchens.html">
              <span className="bp full">
                <img
                  src="/photo-kitchen.webp"
                  alt="BugZero technician in a restaurant kitchen"
                  width="1100"
                  height="1074"
                  loading="lazy"
                />
              </span>
              <h3>What the food safety rules say about pests in your kitchen</h3>
            </Link>
            <p>
              Schedule 4 of the FSSAI rules has a short section on pests. Here it is in plain English, with a
              check for each point.
            </p>
            <p className="bm">
              <time dateTime="2026-12-24">24 December 2026</time>
              <span>Kitchens</span>
            </p>
          </li>
          <li>
            <Link to="/blog-we-are-hiring-goa.html">
              <span className="bp man">
                <img
                  src="/man-run.webp"
                  alt="BugZero technician walking with a tool case"
                  width="710"
                  height="1100"
                  loading="lazy"
                />
              </span>
              <h3>We are hiring in North and South Goa</h3>
            </Link>
            <p>
              Three pest control technicians and one supervisor. Here is what the work is like, and how to
              apply.
            </p>
            <p className="bm">
              <time dateTime="2026-12-24">24 December 2026</time>
              <span>News</span>
            </p>
          </li>
        </ul>
        <p className="more">
          {"Have a question we should answer here? "}
          <Link to="/contact.html#write">Send it to us</Link>.
        </p>
      </section>
      <section className="sec" />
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
