import { Link } from "react-router-dom";
import PitchVideo from "../components/PitchVideo";
import faqs from "../data/faqs.json";
import posts from "../data/posts.json";

const ownerPosts = posts.filter((p) => p.audience === "owners");

const audiences = [
  ["Restaurants and pizzerias", "The menu, opening hours, directions and a way to order, in the languages your customers speak."],
  ["Cafés and bakeries", "Today’s specials, hours that change with the season, and a map that gets people to the door."],
  ["Takeaways and delivery kitchens", "Buttons for the delivery apps you already use, or orders sent straight to your WhatsApp."],
  ["Bars", "Hours that run past midnight, upcoming events and a notice bar for what’s on tonight."],
  ["Businesses with several branches", "A branch picker with hours and directions for each location, and every branch listed for search engines."],
  ["Other local businesses", "Shops and services that need their hours, location and a quick way to get in touch."],
];

const offers = [
  {
    title: "Ordering to your WhatsApp",
    text: "Customers build an order on your site and send it to your WhatsApp as a ready-written message, for pickup or delivery, now or at a chosen time. No ordering platform and no commission.",
    example: "guido-the-goose",
  },
  {
    title: "Table bookings",
    text: "Guests pick a time and a table on your floor plan, and the booking appears on your screen at once. Two guests can never get the same table, and guests change or cancel without calling.",
    example: "table-booking",
  },
  {
    title: "Links to the delivery apps you use",
    text: "Every branch gets its own buttons for apps like Foody and Wolt, plus directions in Google Maps.",
    example: "the-big-bad-wolf",
  },
  {
    title: "Live opening hours",
    text: "An “open now” or “closed” label worked out from your opening hours, including late closings, holidays and a last-orders warning.",
    example: "guido-the-goose",
  },
  {
    title: "Two languages",
    text: "English and your local language, such as Greek, with the tags search engines need to show each visitor the right version.",
    example: "the-big-bad-wolf",
  },
  {
    title: "Found by search engines and AI assistants",
    text: "Your address, opening hours and cuisine as structured data for each location, clear titles and descriptions, and a sitemap, so Google and AI assistants get your details right.",
    example: "the-big-bad-wolf",
  },
  {
    title: "Easy to keep current",
    text: "Opening hours, holiday closures, sold-out dishes and daily specials live in one settings file, so one change updates the whole site.",
    example: "guido-the-goose",
  },
  {
    title: "Fast on phones, cheap to host",
    text: "Static sites built with Astro or plain HTML, CSS and JavaScript load quickly on a phone and can be hosted for free or close to it.",
  },
];

const projectNames = {
  "table-booking": "Table Booking",
  "the-big-bad-wolf": "The Big Bad Wolf",
  "guido-the-goose": "Guido & The Goose",
};

const steps = [
  ["You send me what you already have", "Your Google Maps listing, Instagram, menu and photos. I build from your real content, not filler."],
  ["I build a working version", "On a preview link you can open on your phone and share with your team."],
  ["You check every detail", "Prices, hours, photos and wording. Nothing goes live until you’ve confirmed it."],
  ["It goes live on your domain", "Then I submit it to Google and Bing so it gets found sooner."],
];

// The questions live in src/data/faqs.json, which also feeds the FAQ
// structured data in src/seo.js.

const sectionClass = "grid gap-6 border-t border-line pt-8 lg:grid-cols-12";

const Services = () => (
  <div className="mx-auto max-w-[84rem] px-5 pt-10 md:px-10 md:pt-16">
    <header className="max-w-5xl">
      <h1 className="display text-5xl md:text-7xl">
        <span className="line">
          <span>
            Websites for <span className="accent">restaurants</span> and small businesses.
          </span>
        </span>
      </h1>
      <p className="dim measure enter mt-6 text-lg" style={{ "--d": "120ms" }}>
        I’m Minhajul Hasan, a full-stack developer in Bangladesh. I build
        websites for restaurants, cafés, bakeries, takeaways and other small
        local businesses, working remotely with owners in the UK, Europe, the
        US, Canada and Australia.
      </p>
      <div className="enter mt-8 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ "--d": "240ms" }}>
        <a href="#contact" className="pill pill-primary">
          Tell me about your business
        </a>
        <Link to="/projects" unstable_viewTransition className="textlink tap">
          See the concept sites
        </Link>
      </div>
    </header>

    <div className="mt-20 grid gap-16">
      <section id="pitch" className={sectionClass} aria-labelledby="pitch-title">
        <div className="lg:col-span-3">
          <h2 id="pitch-title" className="display text-3xl md:text-4xl">
            The <span className="whitespace-nowrap">30-second</span> version
          </h2>
          <p className="dim mt-3 max-w-[34ch]">
            Why a restaurant needs a website of its own, told through my two
            concept sites in Cyprus. With sound and captions.
          </p>
        </div>
        <div className="lg:col-span-9">
          <PitchVideo />
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="who-title">
        <h2 id="who-title" className="display text-3xl md:text-4xl lg:col-span-3">
          Who I build for
        </h2>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-9">
          {audiences.map(([name, text]) => (
            <div key={name}>
              <dt className="display text-2xl">{name}</dt>
              <dd className="dim mt-1">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={sectionClass} aria-labelledby="what-title">
        <h2 id="what-title" className="display text-3xl md:text-4xl lg:col-span-3">
          What goes into the site
        </h2>
        <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-9">
          {offers.map(({ title, text, example }) => (
            <div key={title}>
              <dt className="display text-2xl">{title}</dt>
              <dd className="dim mt-1">
                {text}
                {example && (
                  <>
                    {" "}
                    <Link to={`/projects/${example}`} unstable_viewTransition className="textlink">
                      See it in {projectNames[example]}
                    </Link>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={sectionClass} aria-labelledby="how-title">
        <h2 id="how-title" className="display text-3xl md:text-4xl lg:col-span-3">
          How a project runs
        </h2>
        <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-9">
          {steps.map(([name, text]) => (
            <li key={name}>
              <h3 className="display text-2xl">{name}</h3>
              <p className="dim mt-1">{text}</p>
            </li>
          ))}
        </ol>
        <p className="dim measure lg:col-span-9 lg:col-start-4">
          Based in Bangladesh, I work online with restaurants and small
          businesses in the UK, Ireland, Germany, the Netherlands, Cyprus, the
          US, Canada and Australia. Everything happens over WhatsApp and video
          call, so distance doesn’t slow a project down.
        </p>
      </section>

      <section className={sectionClass} aria-labelledby="faq-title">
        <h2 id="faq-title" className="display text-3xl md:text-4xl lg:col-span-3">
          Questions owners ask
        </h2>
        <div className="grid gap-10 lg:col-span-9">
          {faqs.map(({ q, a, more }) => (
            <div key={q}>
              <h3 className="display text-2xl">{q}</h3>
              <p className="measure mt-2">
                {a}
                {more && (
                  <>
                    {" "}
                    <Link to={more.to} unstable_viewTransition className="textlink">
                      {more.label}
                    </Link>
                  </>
                )}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="reading-title">
        <h2 id="reading-title" className="display text-3xl md:text-4xl lg:col-span-3">
          Reading for owners
        </h2>
        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-9">
          {ownerPosts.map((p) => (
            <li key={p.slug}>
              <Link
                to={`/writing/${p.slug}`}
                unstable_viewTransition
                className="display text-2xl text-ink no-underline transition-colors hover:text-accent"
              >
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  </div>
);

export default Services;
