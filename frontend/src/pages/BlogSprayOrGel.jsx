import { Link } from "react-router";

export const meta = {
  title: "Spray, gel or both? How we choose | BugZero",
  description:
    "General pest control is not one fixed treatment. What we use depends on the pest, the place and the people who live there.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Spray, gel or both? How we choose",
      description:
        "General pest control is not one fixed treatment. What we use depends on the pest, the place and the people who live there.",
      datePublished: "2026-12-24",
      dateModified: "2026-12-24",
      image: "https://pestcontrolgoa.in/man-kneel.webp",
      author: { "@type": "Organization", name: "BugZero", url: "https://pestcontrolgoa.in/" },
      publisher: {
        "@type": "Organization",
        name: "BugZero",
        logo: { "@type": "ImageObject", url: "https://pestcontrolgoa.in/touch-icon.png" },
      },
      mainEntityOfPage: "https://pestcontrolgoa.in/blog-spray-or-gel.html",
    },
  ],
};

export default function BlogSprayOrGel() {
  return (
    <>
      <article className="w post">
        <p className="crumb">
          <Link to="/blog.html">Blog</Link>
          {" / How we work"}
        </p>
        <h1>Spray, gel or both? How we choose</h1>
        <p className="lede">
          General pest control is not one fixed treatment. What we use depends on the pest, the place and the
          people who live there.
        </p>
        <p className="bm">
          <time dateTime="2026-12-24">24 December 2026</time>
          <span>1 minute read</span>
          <span>By the BugZero team</span>
        </p>
        <span className="bp man">
          <img src="/man-kneel.webp" alt="Technician placing gel bait" width="654" height="812" />
        </span>
        <div className="prose">
          <section>
            <p>
              Many people ask for “a spray”. Others ask for “only gel”. Both can be right. We look first, then
              choose spray, gel or a mix of the two.
            </p>
          </section>
          <section>
            <h2>Gel bait</h2>
            <p>
              Gel goes in tiny dots inside cracks, hinges and gaps. Cockroaches or ants eat it and carry it
              back to where they hide. It suits kitchens and homes where you want as little spray as possible.
              It works more slowly, and it stops working if someone wipes it off or sprays over it.
            </p>
          </section>
          <section>
            <h2>Spray</h2>
            <p>
              Spray goes along skirting, gaps, drains and other places where insects walk or rest. It suits
              larger areas, outdoor edges and pests that do not eat bait. People and pets stay out while we
              work, and for as long as the technician says after that.
            </p>
          </section>
          <section>
            <h2>Both</h2>
            <p>
              In a heavier case we may use gel in the kitchen, and spray in drains and along the outer edge.
              We never spray over gel.
            </p>
          </section>
          <section>
            <h2>What we ask before we decide</h2>
            <ul>
              <li>Which pest is it, and how bad is it?</li>
              <li>Is it a kitchen, a bedroom, a shop or a garden?</li>
              <li>
                Who lives there? A baby, an older person, someone who is pregnant or someone with asthma can
                change the plan.
              </li>
              <li>Do you have pets, birds or a fish tank?</li>
            </ul>
          </section>
          <section>
            <h2>What you can do</h2>
            <p>
              Tell us honestly about the people and pets at home. It is the most useful thing you can do. No
              insecticide is free of risk, so ask to see the label, and follow the stay-out time.
            </p>
          </section>
          <div className="bnext">
            <Link to="/book.html" className="btn">
              Book a visit
            </Link>
            <Link to="/prepare.html" className="btn ghost2">
              How to prepare for a visit
            </Link>
          </div>
        </div>
      </article>
      <section className="sec grey">
        <div className="w">
          <h2>Read next</h2>
          <ul className="posts">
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
                Schedule 4 of the FSSAI rules has a short section on pests. Here it is in plain English, with
                a check for each point.
              </p>
              <p className="bm">
                <time dateTime="2026-12-24">24 December 2026</time>
                <span>Kitchens</span>
              </p>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
