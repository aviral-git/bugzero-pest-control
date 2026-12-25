import AskButton from "../components/chat/AskButton.jsx";
import { Link } from "react-router";

export const meta = {
  title: "Questions about pest control in Goa | BugZero",
  description:
    "Answers about quotes, warranty, safety, night visits, cancelling, yearly plans and results from BugZero pest control in Goa. Straight answers before you book.",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How do I get a quote?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tell us the type and size of your place, what you are seeing and your area. A photo helps. Every home and business is different, so we understand the problem first, then make a plan and a quote for you. Nothing starts until you agree.",
          },
        },
        {
          "@type": "Question",
          name: "Will all the pests be gone for good?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No honest company can promise that. We do pest control, not extermination. We bring down the pests you have and help keep them from troubling you again. New ones can still come in from outside.",
          },
        },
        {
          "@type": "Question",
          name: "Do you give a warranty?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not for heavy infestations, and not for commercial places or short stays, such as hotels, restaurants, cloud kitchens, Airbnb homes, homestays and daily rentals. For other homes, a warranty applies only if it is written on your quote. Read the warranty rules.",
          },
        },
        {
          "@type": "Question",
          name: "Can you come at night?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We take calls and make visits at any hour. Night visits suit kitchens and shops that cannot close during the day. Between 8 pm and 8 am, there is a night service fee. It is in your quote before you agree.",
          },
        },
        {
          "@type": "Question",
          name: "Is it safe for children and pets?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We use government-approved insecticides, but every insecticide needs care. We tell you which rooms to stay out of and for how long. Tell us before we start about babies, pregnancy, breastfeeding, asthma, pets and fish tanks. Read how we work safely.",
          },
        },
        {
          "@type": "Question",
          name: "Will one visit be enough?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "General pest control covers ants, spiders, cockroaches, lizards, silverfish and small crawling insects in one visit. We recommend a yearly plan with 4 services to keep them down. If the infestation is heavy, we may advise one re-service about 20 days later. Bed bugs can need 1 to 3 services, with the second after 18 days. Extra services are charged, and we send you a quote before you agree. Rats, soil termites and yearly plans work differently, so your quote says how many visits it covers.",
          },
        },
        {
          "@type": "Question",
          name: "Do you use spray or gel?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Spray, gel bait or both. We decide after we look at the pest, how far it has spread, the kind of place, and the people and pets who live there. How we choose.",
          },
        },
        {
          "@type": "Question",
          name: "How do I get ready for the visit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Put food and utensils away, clear the places we need to reach, and tell us about children, older people, pets and fish tanks. See the list for each room.",
          },
        },
        {
          "@type": "Question",
          name: "Can I clean after the treatment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Clean surfaces that touch food before you use them, the way the technician tells you. Do not wash or mop other treated areas unless we say so, because it can make the treatment work for less time. After the treatment.",
          },
        },
        {
          "@type": "Question",
          name: "Do you treat wood borers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. They are beetles that live inside the wood, not termites, so the treatment is different. We spray the wood, inject it, or both. This can stain or change the look of the wood, so please read about it before you book. Wood treatment.",
          },
        },
        {
          "@type": "Question",
          name: "Do you have a yearly plan (AMC)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, for homes and businesses. It has four general pest control services, one every three months. You can add mosquitoes, rodents and outdoor snake prevention. Hotels, Airbnb homes, homestays and restaurants can add bed bugs. Anti-termite and wood borer treatment are separate jobs. Yearly plans.",
          },
        },
        {
          "@type": "Question",
          name: "Can I cancel?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A visit is free to cancel up to 4 hours before. After that, a cancellation charge may apply. A yearly plan is already discounted, so if you cancel it after two services are done, the amount paid is not refundable. Read the cancellation policy.",
          },
        },
        {
          "@type": "Question",
          name: "What if I am not happy with the service?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tell us within 7 days of the visit, and send photos if you can. The sooner, the better. If the complaint is fair, we come back and work on the same problem once more, at no extra charge, on our next available date. We do not refund a visit that was done as agreed. Your rights under the Consumer Protection Act, 2019 still apply. What we put right.",
          },
        },
        {
          "@type": "Question",
          name: "Can you treat an Airbnb or homestay between two guests?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Often, yes. Tell us the check-out and check-in times. Some treatments need the room empty for longer, and we tell you before you book. Pest control for short stays.",
          },
        },
        {
          "@type": "Question",
          name: "Will there be a smell?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Bed bug and wood borer treatments have a strong smell, and thermal fogging smells of fuel. Odourless options are available for bed bugs and wood borers. Gel bait has very little smell. Tell us first if anyone has asthma or breathing trouble.",
          },
        },
        {
          "@type": "Question",
          name: "Who checks the traps, and do you remove dead rats?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "With a one-time service, we install the traps and bait stations. Your housekeeping team checks the traps and disposes of any catch. A yearly plan adds repeat visits where we check the stations and replace the bait. Finding, removing or disposing of rats and mice is not included in either. Read the terms.",
          },
        },
        {
          "@type": "Question",
          name: "Can heat treatment save my mattress?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Often, and we always try to save it first. If the infestation is deep inside, we may advise you to discard the mattress. Heat treatment is an add-on service with its own quote. Heat can discolour or damage some fabrics. Read this before you choose heat.",
          },
        },
        {
          "@type": "Question",
          name: "Who may do pest control in a restaurant or food business?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Use only a licensed pest control operator. Commercial pest control needs a licence under the Insecticides Act, 1968, which the Directorate of Agriculture gives in Goa. The FSSAI inspection checklist also asks for trained and experienced people, with records. What to ask for.",
          },
        },
        {
          "@type": "Question",
          name: "How do you treat a shared cloud kitchen?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "As one building. We treat the units, shared drains, bin room and rider area together, in your quiet hours, and give each unit its own record. Cloud and commercial kitchens.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer herbal pest control?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We do not promise a herbal treatment. We use as little as the job needs: closed gaps, traps and gel bait first, and spray only where it is called for. This is often called integrated pest management.",
          },
        },
        {
          "@type": "Question",
          name: "Do you treat mosquito larvae?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We treat the still water where mosquitoes breed, such as drains, pits and flooded basements, when it cannot be emptied. We do not treat drinking water, wells or fish ponds. Mosquito larvae treatment.",
          },
        },
        {
          "@type": "Question",
          name: "Can you treat a whole housing society or villa?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. For a society, we plan the drains, bins, stairs and garden as one job, and residents can add their own flats. For a villa, we cover the garden and plant room as well as the house.",
          },
        },
        {
          "@type": "Question",
          name: "Are you licensed?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Pest control companies need a licence from the state. Our licence number is on the legal page. You can also ask any company for the things the rules require.",
          },
        },
        {
          "@type": "Question",
          name: "Which insecticides do you use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Professional products from established makers. Our range includes products certified by HACCP International for non-food areas of food businesses. Every insecticide sold in India must be registered with the government body CIB&RC. Ask our technician to show you the label. What we use and why.",
          },
        },
        {
          "@type": "Question",
          name: "How often should a business have pest control?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on the place. A busy kitchen needs far more checks than an office. We inspect first, then agree the dates with you in writing.",
          },
        },
        {
          "@type": "Question",
          name: "I sprayed it myself and they came back. Why?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A spray often reaches only the pests you can see. The nest, eggs or entry gap stays behind. That is what we look for first.",
          },
        },
      ],
    },
  ],
};

export default function Faq() {
  return (
    <>
      <div className="w dochead withz">
        <div>
          <h1>Pest control questions, answered</h1>
          <p>
            {"Straight answers before you book. Cannot find yours? "}
            <AskButton className="lnk" topic="hello" question="Hello">
              Ask BugZero
            </AskButton>
          </p>
        </div>
        <img
          className="cast c-think"
          src="/man-think.webp"
          alt="BugZero technician thinking about a question"
          width="452"
          height="480"
        />
      </div>
      <section className="w faqp">
        <details open>
          <summary>How do I get a quote?</summary>
          <p>
            Tell us the type and size of your place, what you are seeing and your area. A photo helps. Every
            home and business is different, so we understand the problem first, then make a plan and a quote
            for you. Nothing starts until you agree.
          </p>
        </details>
        <details>
          <summary>Will all the pests be gone for good?</summary>
          <p>
            No honest company can promise that. We do pest control, not extermination. We bring down the pests
            you have and help keep them from troubling you again. New ones can still come in from outside.
          </p>
        </details>
        <details>
          <summary>Do you give a warranty?</summary>
          <p>
            {
              "Not for heavy infestations, and not for commercial places or short stays, such as hotels, restaurants, cloud kitchens, Airbnb homes, homestays and daily rentals. For other homes, a warranty applies only if it is written on your quote. "
            }
            <Link to="/refunds.html#warranty">Read the warranty rules</Link>.
          </p>
        </details>
        <details>
          <summary>Can you come at night?</summary>
          <p>
            Yes. We take calls and make visits at any hour. Night visits suit kitchens and shops that cannot
            close during the day. Between 8 pm and 8 am, there is a night service fee. It is in your quote
            before you agree.
          </p>
        </details>
        <details>
          <summary>Is it safe for children and pets?</summary>
          <p>
            {
              "We use government-approved insecticides, but every insecticide needs care. We tell you which rooms to stay out of and for how long. Tell us before we start about babies, pregnancy, breastfeeding, asthma, pets and fish tanks. "
            }
            <Link to="/safety.html">Read how we work safely</Link>.
          </p>
        </details>
        <details>
          <summary>Will one visit be enough?</summary>
          <p>
            General pest control covers ants, spiders, cockroaches, lizards, silverfish and small crawling
            insects in one visit. We recommend a yearly plan with 4 services to keep them down. If the
            infestation is heavy, we may advise one re-service about 20 days later. Bed bugs can need 1 to 3
            services, with the second after 18 days. Extra services are charged, and we send you a quote
            before you agree. Rats, soil termites and yearly plans work differently, so your quote says how
            many visits it covers.
          </p>
        </details>
        <details>
          <summary>Do you use spray or gel?</summary>
          <p>
            {
              "Spray, gel bait or both. We decide after we look at the pest, how far it has spread, the kind of place, and the people and pets who live there. "
            }
            <Link to="/services.html#method">How we choose</Link>.
          </p>
        </details>
        <details>
          <summary>How do I get ready for the visit?</summary>
          <p>
            {
              "Put food and utensils away, clear the places we need to reach, and tell us about children, older people, pets and fish tanks. "
            }
            <Link to="/prepare.html">See the list for each room</Link>.
          </p>
        </details>
        <details>
          <summary>Can I clean after the treatment?</summary>
          <p>
            {
              "Clean surfaces that touch food before you use them, the way the technician tells you. Do not wash or mop other treated areas unless we say so, because it can make the treatment work for less time. "
            }
            <Link to="/prepare.html#after">After the treatment</Link>.
          </p>
        </details>
        <details>
          <summary>Do you treat wood borers?</summary>
          <p>
            {
              "Yes. They are beetles that live inside the wood, not termites, so the treatment is different. We spray the wood, inject it, or both. This can stain or change the look of the wood, so please read about it before you book. "
            }
            <Link to="/prepare.html#wood">Wood treatment</Link>.
          </p>
        </details>
        <details>
          <summary>Do you have a yearly plan (AMC)?</summary>
          <p>
            {
              "Yes, for homes and businesses. It has four general pest control services, one every three months. You can add mosquitoes, rodents and outdoor snake prevention. Hotels, Airbnb homes, homestays and restaurants can add bed bugs. Anti-termite and wood borer treatment are separate jobs. "
            }
            <Link to="/amc.html">Yearly plans</Link>.
          </p>
        </details>
        <details>
          <summary>Can I cancel?</summary>
          <p>
            {
              "A visit is free to cancel up to 4 hours before. After that, a cancellation charge may apply. A yearly plan is already discounted, so if you cancel it after two services are done, the amount paid is not refundable. "
            }
            <Link to="/refunds.html">Read the cancellation policy</Link>.
          </p>
        </details>
        <details>
          <summary>What if I am not happy with the service?</summary>
          <p>
            {
              "Tell us within 7 days of the visit, and send photos if you can. The sooner, the better. If the complaint is fair, we come back and work on the same problem once more, at no extra charge, on our next available date. We do not refund a visit that was done as agreed. Your rights under the Consumer Protection Act, 2019 still apply. "
            }
            <Link to="/refunds.html#happy">What we put right</Link>.
          </p>
        </details>
        <details>
          <summary>Can you treat an Airbnb or homestay between two guests?</summary>
          <p>
            {
              "Often, yes. Tell us the check-out and check-in times. Some treatments need the room empty for longer, and we tell you before you book. "
            }
            <Link to="/short-stays.html">Pest control for short stays</Link>.
          </p>
        </details>
        <details>
          <summary>Will there be a smell?</summary>
          <p>
            Bed bug and wood borer treatments have a strong smell, and thermal fogging smells of fuel.
            Odourless options are available for bed bugs and wood borers. Gel bait has very little smell. Tell
            us first if anyone has asthma or breathing trouble.
          </p>
        </details>
        <details>
          <summary>Who checks the traps, and do you remove dead rats?</summary>
          <p>
            {
              "With a one-time service, we install the traps and bait stations. Your housekeeping team checks the traps and disposes of any catch. A yearly plan adds repeat visits where we check the stations and replace the bait. Finding, removing or disposing of rats and mice is not included in either. "
            }
            <Link to="/terms.html#rodents">Read the terms</Link>.
          </p>
        </details>
        <details>
          <summary>Can heat treatment save my mattress?</summary>
          <p>
            {
              "Often, and we always try to save it first. If the infestation is deep inside, we may advise you to discard the mattress. Heat treatment is an add-on service with its own quote. Heat can discolour or damage some fabrics. "
            }
            <Link to="/pest-bed-bugs.html#heat">Read this before you choose heat</Link>.
          </p>
        </details>
        <details>
          <summary>Who may do pest control in a restaurant or food business?</summary>
          <p>
            {
              "Use only a licensed pest control operator. Commercial pest control needs a licence under the Insecticides Act, 1968, which the Directorate of Agriculture gives in Goa. The FSSAI inspection checklist also asks for trained and experienced people, with records. "
            }
            <Link to="/food-businesses.html#licensed">What to ask for</Link>.
          </p>
        </details>
        <details>
          <summary>How do you treat a shared cloud kitchen?</summary>
          <p>
            {
              "As one building. We treat the units, shared drains, bin room and rider area together, in your quiet hours, and give each unit its own record. "
            }
            <Link to="/food-businesses.html#cloud">Cloud and commercial kitchens</Link>.
          </p>
        </details>
        <details>
          <summary>Do you offer herbal pest control?</summary>
          <p>
            We do not promise a herbal treatment. We use as little as the job needs: closed gaps, traps and
            gel bait first, and spray only where it is called for. This is often called integrated pest
            management.
          </p>
        </details>
        <details>
          <summary>Do you treat mosquito larvae?</summary>
          <p>
            {
              "Yes. We treat the still water where mosquitoes breed, such as drains, pits and flooded basements, when it cannot be emptied. We do not treat drinking water, wells or fish ponds. "
            }
            <Link to="/pest-mosquitoes.html#larvae">Mosquito larvae treatment</Link>.
          </p>
        </details>
        <details>
          <summary>Can you treat a whole housing society or villa?</summary>
          <p>
            Yes. For a society, we plan the drains, bins, stairs and garden as one job, and residents can add
            their own flats. For a villa, we cover the garden and plant room as well as the house.
          </p>
        </details>
        <details>
          <summary>Are you licensed?</summary>
          <p>
            {"Pest control companies need a licence from the state. Our licence number is on the "}
            <Link to="/legal.html#licence">legal page</Link>
            {". You can also ask any company for the "}
            <Link to="/safety.html#rules">things the rules require</Link>.
          </p>
        </details>
        <details>
          <summary>Which insecticides do you use?</summary>
          <p>
            {
              "Professional products from established makers. Our range includes products certified by HACCP International for non-food areas of food businesses. Every insecticide sold in India must be registered with the government body CIB&RC. Ask our technician to show you the label. "
            }
            <Link to="/safety.html#products">What we use and why</Link>.
          </p>
        </details>
        <details>
          <summary>How often should a business have pest control?</summary>
          <p>
            It depends on the place. A busy kitchen needs far more checks than an office. We inspect first,
            then agree the dates with you in writing.
          </p>
        </details>
        <details>
          <summary>I sprayed it myself and they came back. Why?</summary>
          <p>
            A spray often reaches only the pests you can see. The nest, eggs or entry gap stays behind. That
            is what we look for first.
          </p>
        </details>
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
