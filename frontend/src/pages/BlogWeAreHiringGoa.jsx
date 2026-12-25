import { Link } from "react-router";

export const meta = {
  title: "We are hiring in North and South Goa | BugZero",
  description:
    "Three pest control technicians and one supervisor. Here is what the work is like, and how to apply.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "We are hiring in North and South Goa",
      description:
        "Three pest control technicians and one supervisor. Here is what the work is like, and how to apply.",
      datePublished: "2026-12-24",
      dateModified: "2026-12-24",
      image: "https://pestcontrolgoa.in/man-run.webp",
      author: { "@type": "Organization", name: "BugZero", url: "https://pestcontrolgoa.in/" },
      publisher: {
        "@type": "Organization",
        name: "BugZero",
        logo: { "@type": "ImageObject", url: "https://pestcontrolgoa.in/touch-icon.png" },
      },
      mainEntityOfPage: "https://pestcontrolgoa.in/blog-we-are-hiring-goa.html",
    },
  ],
};

export default function BlogWeAreHiringGoa() {
  return (
    <>
      <article className="w post">
        <p className="crumb">
          <Link to="/blog.html">Blog</Link>
          {" / News"}
        </p>
        <h1>We are hiring in North and South Goa</h1>
        <p className="lede">
          Three pest control technicians and one supervisor. Here is what the work is like, and how to apply.
        </p>
        <p className="bm">
          <time dateTime="2026-12-24">24 December 2026</time>
          <span>1 minute read</span>
          <span>By the BugZero team</span>
        </p>
        <span className="bp man">
          <img
            src="/man-run.webp"
            alt="BugZero technician walking with a tool case"
            width="710"
            height="1100"
          />
        </span>
        <div className="prose">
          <section>
            <p>BugZero is looking for careful, polite people who like solving problems.</p>
          </section>
          <section>
            <h2>The jobs</h2>
            <ul>
              <li>
                <Link to="/job-pest-control-technician.html">Pest control technician</Link>: 2 in North Goa
                and 1 in South Goa
              </li>
              <li>
                <Link to="/job-pest-control-supervisor.html">Pest control supervisor</Link>: 1
              </li>
            </ul>
          </section>
          <section>
            <h2>What you need</h2>
            <p>
              A valid two-wheeler driving licence is a must. Your own two-wheeler is preferred. You should be
              18 or older and willing to work extended shifts. The jobs are full time, and the salary depends
              on your experience and the interview rounds. Shifts can run late, because our customers call day
              and night. Regional languages, such as Konkani or Marathi, are a plus.
            </p>
          </section>
          <section>
            <h2>What a day is like</h2>
            <p>
              You might start with ants in a flat, check a hotel room for bed bugs after lunch, and treat a
              restaurant kitchen once it closes. You inspect first, treat second and explain everything in
              between.
            </p>
          </section>
          <section>
            <h2>How to apply</h2>
            <p>
              {"Send your details on the "}
              <Link to="/careers.html#apply">careers page</Link>. We never charge a fee to apply, interview or
              join. If anyone asks you for money in our name, please tell us.
            </p>
          </section>
          <div className="bnext">
            <Link to="/careers.html" className="btn">
              See the open jobs
            </Link>
          </div>
        </div>
      </article>
      <section className="sec grey">
        <div className="w">
          <h2>Read next</h2>
          <ul className="posts">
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
                General pest control is not one fixed treatment. What we use depends on the pest, the place
                and the people who live there.
              </p>
              <p className="bm">
                <time dateTime="2026-12-24">24 December 2026</time>
                <span>How we work</span>
              </p>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
