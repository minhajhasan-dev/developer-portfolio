import { Link } from "react-router-dom";
import Portrait from "../components/Portrait";

const caseLink = (slug, name) => (
  <Link to={`/projects/${slug}`} unstable_viewTransition className="textlink">
    {name}
  </Link>
);

const facts = [
  [
    "What I build",
    <>
      Websites that put the practical facts first: the menu, the opening
      hours, where you are and how to order. My newest project is{" "}
      {caseLink("odd-kettle", "Odd Kettle")}, a concept coffee shop where three
      questions lead to one bag and checkout runs in Stripe’s test mode. Before
      it came{" "}
      {caseLink("gol-and-glow", "Gol & Glow Boutique")}, a concept website for a
      handmade hair accessory shop in Georgia, USA, with a 3D clip that comes
      apart as you scroll,{" "}
      {caseLink("tidewell", "Tidewell")}, a concept AI assistant for a dog
      salon that answers only from what the owner has written,{" "}
      {caseLink("fairhand", "Fairhand")}, a concept app for tradespeople that
      turns an accepted quote into an invoice,{" "}
      {caseLink("larkrigg-halt", "Larkrigg Halt")}, a concept website for a
      guesthouse that takes you through a day there in 3D, a{" "}
      {caseLink("table-booking", "table booking app")} with a live floor plan,
      where the database itself refuses double bookings, and two
      concept sites for restaurants in Cyprus, as pitches:{" "}
      {caseLink("the-big-bad-wolf", "The Big Bad Wolf")}, a souvlaki bar with
      four branches, and {caseLink("guido-the-goose", "Guido & The Goose")}, a
      wood-fired pizzeria in Nicosia. All eight are live.
    </>,
  ],
  [
    "How I build",
    "Static sites with Astro, or plain HTML, CSS and JavaScript, when a business needs speed and low hosting costs. React, Node.js, Express and MongoDB, or Ruby on Rails, when a project needs accounts, payments or a database.",
  ],
  [
    "Where I work from",
    "Bangladesh, on GMT+6. I work remotely with clients in the UK, Europe, the US, Canada and Australia. I’m 5–6 hours ahead of the UK, so your morning is my afternoon.",
  ],
  [
    "Education",
    "A Diploma in Engineering (Electrical) from Faridpur Polytechnic Institute in 2022, then the Complete Web Development course at Programming Hero in 2024, which is where I moved into web development.",
  ],
  [
    "Working with AI",
    "I build with Claude Code as a pair programmer, from planning to review, and I check every change myself before it ships.",
  ],
];

const AboutMe = () => (
  <div className="mx-auto max-w-[84rem] px-5 pt-10 md:px-10 md:pt-16">
    <header className="max-w-4xl">
      <h1 className="display text-6xl md:text-8xl">
        <span className="line">
          <span>
        Problem solver, <span className="accent">coder</span>.
      </span>
        </span>
      </h1>
      <p className="dim measure enter mt-6 text-lg" style={{ "--d": "120ms" }}>
        I’m Minhajul Hasan, a full-stack developer in Bangladesh. I build
        websites for restaurants, cafés and small businesses, and web apps when
        a project needs more, working remotely with clients in the UK, Europe,
        the US, Canada and Australia.
      </p>
    </header>

    <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
      <figure className="lg:col-span-4 lg:order-2">
        <Portrait resolve eager />
      </figure>

      <div className="lg:col-span-8 lg:order-1">
        <dl className="grid gap-10">
          {facts.map(([title, text]) => (
            <div key={title} className="grid gap-2 border-t border-line pt-6 md:grid-cols-12 md:gap-8">
              <dt className="display text-2xl md:col-span-4">{title}</dt>
              <dd className="measure md:col-span-8">{text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <Link to="/services" unstable_viewTransition className="textlink tap">
            What I build for businesses
          </Link>
          <Link to="/resume" unstable_viewTransition className="textlink tap">
            Resume
          </Link>
        </div>
      </div>
    </div>
  </div>
);

export default AboutMe;
