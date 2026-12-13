import { Link } from "react-router-dom";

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
  "the-big-bad-wolf": "The Big Bad Wolf",
  "guido-the-goose": "Guido & The Goose",
};

const steps = [
  ["You send me what you already have", "Your Google Maps listing, Instagram, menu and photos. I build from your real content, not filler."],
  ["I build a working version", "On a preview link you can open on your phone and share with your team."],
  ["You check every detail", "Prices, hours, photos and wording. Nothing goes live until you’ve confirmed it."],
  ["It goes live on your domain", "Then I submit it to Google and Bing so it gets found sooner."],
];

const faqs = [
  [
    "Do I need a website if I’m already on Google Maps, Instagram and delivery apps?",
    "Those are worth keeping, but each one shows only part of the picture, and you don’t control how. A website is the one place with your full menu, your real hours, every branch and every way to order, in your own words. Google and AI assistants read it too, which helps them get your details right.",
  ],
  [
    "Can customers order through the website?",
    "Yes, in two ways. Each branch can link to the delivery apps you already use, such as Foody or Wolt. Or customers build an order on your site and send it to your WhatsApp as a ready-written message, with no ordering platform and no commission, and you confirm it there.",
  ],
  [
    "Can the website be in two languages?",
    "Yes. Both of my Cyprus concept sites work in English and Greek. When people search in both languages, each language gets its own address and tags, so Google shows them the right one.",
  ],
  [
    "Will my website show up on Google?",
    "Nobody can honestly promise a position on Google. What I can do is make your details easy for search engines and AI assistants to read: your address, opening hours and cuisine as structured data for each location, clear titles and descriptions in each language, and a sitemap.",
  ],
  [
    "Can I update my opening hours and specials myself?",
    "Yes. Opening hours, holiday closures, sold-out dishes and daily specials live in one settings file, laid out so you can change a value without touching anything else.",
  ],
  [
    "Can you work with a business in the UK, Europe or the US from Bangladesh?",
    "Yes, I work remotely. Bangladesh is on GMT+6 all year, so I’m 5–6 hours ahead of the UK and 4–5 hours ahead of Central Europe: your morning is my afternoon. With the US East Coast I’m 10–11 hours ahead, so we’d talk in your morning and my evening.",
  ],
  [
    "Do you only build restaurant websites?",
    "No. Restaurants and small businesses are my focus, but I’m a full-stack developer. I also build web apps with React, Node.js, Express and MongoDB, or with Ruby on Rails, when a project needs accounts, payments or a database.",
  ],
  [
    "How do we start?",
    "Send me a message through the form below or on WhatsApp. Tell me about your business, share your Google Maps or Instagram link, and say what you want the website to do.",
  ],
];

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
        local businesses, working remotely with owners in the UK, Europe and
        the US.
      </p>
      <div className="enter mt-8 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ "--d": "240ms" }}>
        <a href="#contact" className="pill pill-primary">
          Tell me about your business
        </a>
        <Link to="/projects" unstable_viewTransition className="textlink">
          See the concept sites
        </Link>
      </div>
    </header>

    <div className="mt-20 grid gap-16">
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
      </section>

      <section className={sectionClass} aria-labelledby="faq-title">
        <h2 id="faq-title" className="display text-3xl md:text-4xl lg:col-span-3">
          Questions owners ask
        </h2>
        <div className="grid gap-10 lg:col-span-9">
          {faqs.map(([q, a]) => (
            <div key={q}>
              <h3 className="display text-2xl">{q}</h3>
              <p className="measure mt-2">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  </div>
);

export default Services;
