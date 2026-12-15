import { Link } from "react-router-dom";
import projects from "../data/projects.json";
import skills from "../data/skills.json";
import { SITE_URL } from "../site";

// "2026-11" -> "November 2026"
const monthYear = (ym) =>
  new Date(`${ym}-01T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

const education = [
  ["Diploma in Engineering (Electrical)", "Faridpur Polytechnic Institute", "2022"],
  ["Complete Web Development", "Programming Hero", "2024"],
];

// Written out in full so the printed copy keeps the addresses.
const profiles = [
  ["Website", SITE_URL],
  ["GitHub", "https://github.com/minhajhasan-dev"],
  ["LinkedIn", "https://www.linkedin.com/in/minhajul-hasan"],
];
const bare = (href) => href.replace(/^https?:\/\/(www\.)?/, "");

const sectionClass = "grid gap-6 border-t border-line pt-8 lg:grid-cols-12";
const headingClass = "display text-3xl md:text-4xl lg:col-span-3";

const Resume = () => (
  <div className="resume mx-auto max-w-[84rem] px-5 pt-10 md:px-10 md:pt-16">
    <header className="max-w-4xl">
      <h1 className="display text-6xl md:text-8xl">
        <span className="line">
          <span>
            Minhajul <span className="accent">Hasan</span>
          </span>
        </span>
      </h1>
      <p className="enter mt-6 text-xl" style={{ "--d": "120ms" }}>
        Full-stack developer · Bangladesh · Remote
      </p>
      <p className="dim measure enter mt-4 text-lg" style={{ "--d": "180ms" }}>
        I build websites for restaurants, cafés and small businesses, and full-stack
        web apps when a project needs accounts, payments or a database. I work
        remotely with clients in the UK, Europe, the US, Canada and Australia.
      </p>
      <ul className="enter mt-5 flex flex-wrap gap-x-6 gap-y-6" style={{ "--d": "210ms" }} aria-label="Profiles">
        {profiles.map(([label, href]) => (
          <li key={label}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="textlink tap" aria-label={`${label}: ${bare(href)} (opens in a new tab)`}>
              {bare(href)}
            </a>
          </li>
        ))}
      </ul>
      <div className="no-print enter mt-8 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ "--d": "240ms" }}>
        <button type="button" className="pill pill-primary" onClick={() => window.print()}>
          Save as PDF
        </button>
        <a href="#contact" className="textlink tap">
          Contact me
        </a>
      </div>
    </header>

    <div className="mt-20 grid gap-16">
      <section className={sectionClass} aria-labelledby="r-projects">
        <h2 id="r-projects" className={headingClass}>
          Projects
        </h2>
        <div className="grid gap-10 lg:col-span-9">
          {projects.map((p) => (
            <article key={p.slug}>
              <p className="dim text-sm">
                {p.type}
                {p.location ? ` · ${p.location}` : ""}
                {p.built ? ` · ${monthYear(p.built)}` : ""}
              </p>
              <h3 className="display mt-1 text-2xl md:text-3xl">
                <Link to={`/projects/${p.slug}`} unstable_viewTransition className="text-ink no-underline transition-colors hover:text-accent">
                  {p.project_name}
                </Link>
              </h3>
              <p className="measure mt-2">{p.description}</p>
              <p className="dim mt-2 text-sm">{p.technologies_used.join(" · ")}</p>
              <p className="dim mt-1 text-sm">Live: {bare(p.live_link).replace(/\/$/, "")}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="r-skills">
        <h2 id="r-skills" className={headingClass}>
          Skills
        </h2>
        <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-9">
          {skills.map((g) => (
            <div key={g.title}>
              <dt className="display text-2xl">{g.title}</dt>
              <dd className="dim mt-1">{g.items.map(([name]) => name).join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={sectionClass} aria-labelledby="r-education">
        <h2 id="r-education" className={headingClass}>
          Education
        </h2>
        <dl className="grid gap-6 lg:col-span-9">
          {education.map(([name, where, year]) => (
            <div key={name}>
              <dt className="display text-2xl">{name}</dt>
              <dd className="dim mt-1">
                {where}, {year}
              </dd>
            </div>
          ))}
        </dl>
      </section>

    </div>
  </div>
);

export default Resume;
