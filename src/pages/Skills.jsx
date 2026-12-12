const groups = [
  {
    title: "Frontend",
    items: [
      ["JavaScript", "Strong JS fundamentals, ES6+ features, and modern JS concepts."],
      ["React", "Building fast and efficient React Apps and websites."],
      ["Tailwind CSS", "Proficient in TailwindCSS, a utility-first CSS framework."],
      ["CSS", "Proficient in CSS, and modern CSS frameworks."],
      ["Astro", "Building fast, content-focused websites with Astro."],
      ["Responsive design", "Layouts that work from phones to wide desktops, with accessible, keyboard-friendly controls."],
    ],
  },
  {
    title: "Backend",
    items: [
      ["Node.js", "Building scalable backend applications using NodeJS."],
      ["Express", "Building robust backend APIs using ExpressJS."],
      ["MongoDB", "Using MongoDB for scalable databases on the backend."],
      ["Ruby on Rails", "Building full-stack web applications with Ruby on Rails."],
      ["REST APIs", "Designing clear endpoints that connect React frontends to the database."],
      ["Firebase", "Authentication and hosting for full-stack web apps."],
    ],
  },
  {
    title: "AI-assisted development",
    items: [
      ["Claude Code", "Building features with an AI pair programmer: planning, implementing, reviewing and testing in the real codebase."],
      ["AI-guided design", "Directing AI tools with a written product brief and design system, then reviewing the result against it."],
      ["Prompt engineering", "Writing clear briefs and constraints so AI output is production-ready, then checking it before it ships."],
    ],
  },
  {
    title: "Tooling and delivery",
    items: [
      ["Git", "DevOps tools for streamlined source code management."],
      ["Vite", "Fast local development and optimised production builds."],
      ["Deployment", "Shipping to Vercel, Netlify and Firebase Hosting, with live links for every project."],
    ],
  },
];

const Skills = () => (
  <div className="mx-auto max-w-[84rem] px-5 pt-10 md:px-10 md:pt-16">
    <header className="max-w-4xl">
      <h1 className="display text-6xl md:text-8xl">
        <span className="line">
          <span>
        What I build <span className="accent">with</span>.
      </span>
        </span>
      </h1>
      <p className="dim measure enter mt-6 text-lg" style={{ "--d": "120ms" }}>
        As a full-stack developer, these are the skills I bring.
      </p>
    </header>

    <div className="mt-20 grid gap-16">
      {groups.map((g) => (
        <section key={g.title} className="grid gap-6 border-t border-line pt-8 lg:grid-cols-12" aria-labelledby={`g-${g.title}`}>
          <h2 id={`g-${g.title}`} className="display text-3xl md:text-4xl lg:col-span-3">
            {g.title}
          </h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-9">
            {g.items.map(([name, text]) => (
              <div key={name}>
                <dt className="display text-2xl">{name}</dt>
                <dd className="dim mt-1">{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  </div>
);

export default Skills;
