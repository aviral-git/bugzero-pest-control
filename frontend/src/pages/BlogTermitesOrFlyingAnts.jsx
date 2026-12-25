import { Link } from "react-router";

export const meta = {
  title: "Flying ants or termites? Look at the wings | BugZero",
  description:
    "Winged insects round the light, and wings on the window sill. One of these is a nuisance. The other eats your door frames.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Flying ants or termites? Look at the wings",
      description:
        "Winged insects round the light, and wings on the window sill. One of these is a nuisance. The other eats your door frames.",
      datePublished: "2026-12-24",
      dateModified: "2026-12-24",
      image: "https://pestcontrolgoa.in/share.png",
      author: { "@type": "Organization", name: "BugZero", url: "https://pestcontrolgoa.in/" },
      publisher: {
        "@type": "Organization",
        name: "BugZero",
        logo: { "@type": "ImageObject", url: "https://pestcontrolgoa.in/touch-icon.png" },
      },
      mainEntityOfPage: "https://pestcontrolgoa.in/blog-termites-or-flying-ants.html",
    },
  ],
};

export default function BlogTermitesOrFlyingAnts() {
  return (
    <>
      <article className="w post">
        <p className="crumb">
          <Link to="/blog.html">Blog</Link>
          {" / Termites"}
        </p>
        <h1>Flying ants or termites? Look at the wings</h1>
        <p className="lede">
          Winged insects round the light, and wings on the window sill. One of these is a nuisance. The other
          eats your door frames.
        </p>
        <p className="bm">
          <time dateTime="2026-12-24">24 December 2026</time>
          <span>1 minute read</span>
          <span>By the BugZero team</span>
        </p>
        <span className="bp full">
          <img
            src="/scene-house.svg"
            alt="Cutaway of a Goan house with termites in the soil"
            width="900"
            height="690"
          />
        </span>
        <div className="prose">
          <section>
            <p>
              Both termites and ants send out winged insects to start new nests. They look alike at first.
              Catch one with a piece of clear tape and check three things.
            </p>
          </section>
          <section>
            <h2>Three ways to tell</h2>
            <div className="tw" tabIndex="0" role="region" aria-label="Termites and flying ants compared">
              <table className="rules">
                <thead>
                  <tr>
                    <th scope="col">Look at</th>
                    <th scope="col">Termite</th>
                    <th scope="col">Flying ant</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Wings</th>
                    <td>Front and back pairs are the same length</td>
                    <td>Front pair is longer</td>
                  </tr>
                  <tr>
                    <th scope="row">Waist</th>
                    <td>Thick and straight</td>
                    <td>Narrow, pinched</td>
                  </tr>
                  <tr>
                    <th scope="row">Feelers</th>
                    <td>Straight, like tiny beads</td>
                    <td>Bent, like an elbow</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
          <section>
            <h2>Wings on the floor</h2>
            <p>
              Termites drop their wings soon after they fly. A small pile of equal wings on a window sill is a
              warning, even if you never saw the insects.
            </p>
          </section>
          <section>
            <h2>Then check the wood</h2>
            <ul>
              <li>Thin lines of mud on walls, pillars or behind cupboards</li>
              <li>Door frames that sound hollow when you tap them</li>
              <li>Paint that bubbles for no clear reason</li>
            </ul>
          </section>
          <section>
            <h2>What to do next</h2>
            <ol>
              <li>Keep a few insects or wings in a jar, or take a clear photo.</li>
              <li>Do not break the mud lines before an inspection. They show us the route.</li>
              <li>Do not spray. It kills the ones you see and leaves the nest.</li>
              <li>Book an inspection.</li>
            </ol>
          </section>
          <section className="srcs">
            <h2>Where this comes from</h2>
            <ul>
              <li>
                <a
                  href="https://extension.msstate.edu/insects/termites/are-these-termites-or-ants"
                  rel="noopener"
                >
                  Mississippi State University Extension: termites or ants?
                </a>
              </li>
              <li>
                <a
                  href="https://extension.okstate.edu/programs/digital-diagnostics/insects-and-arthropods/subterranean-termite-reticulitermes-sp/"
                  rel="noopener"
                >
                  Oklahoma State University Extension: subterranean termites
                </a>
              </li>
            </ul>
          </section>
          <div className="bnext">
            <Link to="/book.html?pest=termite" className="btn">
              Book a visit
            </Link>
            <Link to="/pest-termites.html" className="btn ghost2">
              Termite treatment in Goa
            </Link>
          </div>
        </div>
      </article>
      <section className="sec grey">
        <div className="w">
          <h2>Read next</h2>
          <ul className="posts">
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
        </div>
      </section>
    </>
  );
}
