import { Link } from "react-router";

export const meta = {
  title: "One dry day a week keeps mosquitoes down | BugZero",
  description:
    "The mosquito that spreads dengue breeds in the clean water round your own home. Ten minutes a week breaks the cycle.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "One dry day a week keeps mosquitoes down",
      description:
        "The mosquito that spreads dengue breeds in the clean water round your own home. Ten minutes a week breaks the cycle.",
      datePublished: "2026-12-24",
      dateModified: "2026-12-24",
      image: "https://pestcontrolgoa.in/photo-night.webp",
      author: { "@type": "Organization", name: "BugZero", url: "https://pestcontrolgoa.in/" },
      publisher: {
        "@type": "Organization",
        name: "BugZero",
        logo: { "@type": "ImageObject", url: "https://pestcontrolgoa.in/touch-icon.png" },
      },
      mainEntityOfPage: "https://pestcontrolgoa.in/blog-weekly-dry-day-mosquitoes.html",
    },
  ],
};

export default function BlogWeeklyDryDayMosquitoes() {
  return (
    <>
      <article className="w post">
        <p className="crumb">
          <Link to="/blog.html">Blog</Link>
          {" / Mosquitoes"}
        </p>
        <h1>One dry day a week keeps mosquitoes down</h1>
        <p className="lede">
          The mosquito that spreads dengue breeds in the clean water round your own home. Ten minutes a week
          breaks the cycle.
        </p>
        <p className="bm">
          <time dateTime="2026-12-24">24 December 2026</time>
          <span>1 minute read</span>
          <span>By the BugZero team</span>
        </p>
        <span className="bp full">
          <img
            src="/photo-night.webp"
            alt="BugZero technician outside a Goan house at night"
            width="1100"
            height="1074"
          />
        </span>
        <div className="prose">
          <section>
            <p>
              Aedes mosquitoes spread dengue and chikungunya. They do not need a swamp. A bucket, a flower pot
              tray or a cooler is enough, and they mostly bite during the day.
            </p>
          </section>
          <section>
            <h2>Why once a week</h2>
            <p>
              Mosquitoes lay eggs in still water, and the young need about a week in it before they can fly.
              If the water goes every week, they never finish growing. India’s national mosquito programme
              advises that no container should hold water for longer than that.
            </p>
          </section>
          <section>
            <h2>The ten-minute round</h2>
            <ul>
              <li>Empty and scrub buckets, drums and coolers.</li>
              <li>Tip out plant trays and flower vases.</li>
              <li>Check the lid on the overhead tank. It should close tightly.</li>
              <li>Clear leaves from roof gutters and drains.</li>
              <li>Turn over or throw away tyres, coconut shells and broken pots.</li>
              <li>Change the water in pet and bird bowls.</li>
            </ul>
          </section>
          <section>
            <h2>Villas and closed homes</h2>
            <p>
              An empty home is often the worst place on the lane. Ask your caretaker to do the round, and to
              flush every toilet and cover the pool or the well.
            </p>
          </section>
          <section>
            <h2>When to call us, and when to call a doctor</h2>
            <p>
              If you do this every week and mosquitoes are still bad, the water is somewhere you have not
              found. We can look for it, treat water that cannot be emptied, and fog where it suits the site
              and the health authority has approved it.
            </p>
            <p>
              For a fever, especially with body pain or a rash, see a doctor. Pest control cannot tell you if
              it is dengue.
            </p>
          </section>
          <section className="srcs">
            <h2>Where this comes from</h2>
            <ul>
              <li>
                <a
                  href="https://ncvbdc.mohfw.gov.in/Doc/Guidelines%20for%20source%20reduction.pdf"
                  rel="noopener"
                >
                  National Center for Vector Borne Diseases Control: source reduction
                </a>
              </li>
              <li>
                <a
                  href="https://ncvbdc.mohfw.gov.in/Doc/Guidelines/Guidelines-Prevention-Control-of-Dengue-in-School-2019.pdf"
                  rel="noopener"
                >
                  NCVBDC: preventing dengue in schools
                </a>
              </li>
            </ul>
          </section>
          <div className="bnext">
            <Link to="/book.html?pest=mosquito" className="btn">
              Book a visit
            </Link>
            <Link to="/pest-mosquitoes.html" className="btn ghost2">
              Mosquito control in Goa
            </Link>
          </div>
        </div>
      </article>
      <section className="sec grey">
        <div className="w">
          <h2>Read next</h2>
          <ul className="posts">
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
                Schedule 4 of the FSSAI rules has a short section on pests. Here it is in plain English, with
                a check for each point.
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
            <li>
              <Link to="/blog-monsoon-pest-control-goa.html">
                <span className="bp man">
                  <img
                    src="/man-torch.webp"
                    alt="Technician inspecting with a torch"
                    width="481"
                    height="1314"
                    loading="lazy"
                  />
                </span>
                <h3>Monsoon pest control in Goa: what to do, month by month</h3>
              </Link>
              <p>
                The rains bring termites, mosquitoes, rats and ants closer to the house. Here is what to do
                before, during and after them.
              </p>
              <p className="bm">
                <time dateTime="2026-12-24">24 December 2026</time>
                <span>Seasons</span>
              </p>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
