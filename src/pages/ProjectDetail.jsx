import { FiArrowUpRight } from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import projects from "../data/projects.json";
import useInView from "../hooks/useInView";

// "2026-12-12" -> "December 2026", the same at build time and in the browser.
const monthYear = (date) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

const ProjectDetail = () => {
  const { slug } = useParams();
  const [ref, inView, near] = useInView();
  const index = projects.findIndex((p) => p.slug === slug);

  if (index === -1) {
    return (
      <div className="mx-auto max-w-[84rem] px-5 pt-16 md:px-10">
        <h1 className="display text-5xl md:text-7xl">
          Project <span className="accent">not found</span>.
        </h1>
        <Link to="/projects" unstable_viewTransition className="pill pill-primary mt-8">
          All projects
        </Link>
      </div>
    );
  }

  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto max-w-[84rem] px-5 pt-10 md:px-10 md:pt-16">
      <Link to="/projects" unstable_viewTransition className="textlink tap text-sm">
        All projects
      </Link>

      <header className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="dim text-sm">
            {p.type}
            {p.location ? ` · ${p.location}` : ""}
            {" · Updated "}
            <time dateTime={p.updated}>{monthYear(p.updated)}</time>
          </p>
          <h1 className="display mt-3 text-6xl md:text-8xl">
            <span className="line">
              <span>{p.project_name}</span>
            </span>
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-span-4 lg:justify-end">
          <a
            href={p.live_link}
            target="_blank"
            rel="noopener noreferrer"
            className="pill pill-primary"
            aria-label={`Open live site: ${p.project_name} (opens in a new tab)`}
          >
            Open live site <FiArrowUpRight aria-hidden="true" />
          </a>
          {p.github_link && (
            <a
              href={p.github_link}
              target="_blank"
              rel="noopener noreferrer"
              className="textlink tap"
              aria-label={`Source on GitHub: ${p.project_name} (opens in a new tab)`}
            >
              Source on GitHub
            </a>
          )}
        </div>
      </header>

      <p className="measure mt-8 text-lg md:text-xl">{p.description}</p>

      <div ref={ref} data-inview={inView} className="case mt-12">
        <div className="case-frame">
          <div
            className="dots"
            aria-hidden="true"
            style={
              near
                ? {
                    "--dots": `url(/work/${p.slug}-dots.webp)`,
                    "--dots-ink": `url(/work/${p.slug}-dots-ink.webp)`,
                  }
                : undefined
            }
          />
          <img
            src={p.image}
            alt={p.image_alt}
            width="1200"
            height="700"
            loading="eager"
            decoding="async"
          />
        </div>
      </div>

      {p.sections?.map((s, i) => (
        <section
          key={s.title}
          className={`${i === 0 ? "mt-16" : "mt-12"} grid gap-6 border-t border-line pt-10 lg:grid-cols-12 lg:gap-10`}
          aria-labelledby={`section-${i}`}
        >
          <h2 id={`section-${i}`} className="display text-3xl md:text-4xl lg:col-span-4">
            {s.title}
          </h2>
          <div className="grid gap-5 text-lg lg:col-span-8">
            {s.body.map((para) => (
              <p key={para} className="measure">
                {para}
              </p>
            ))}
          </div>
        </section>
      ))}

      <section
        className={`${p.sections?.length ? "mt-12" : "mt-16"} grid gap-6 border-t border-line pt-10 lg:grid-cols-12 lg:gap-10`}
        aria-labelledby="features-title"
      >
        <h2 id="features-title" className="display text-3xl md:text-4xl lg:col-span-4">
          What it does
        </h2>
        <div className="lg:col-span-8">
          <ul className="feature-list grid gap-4 text-lg">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          {p.note && <p className="dim mt-6 text-sm">{p.note}</p>}
        </div>
      </section>

      <section
        className="mt-12 grid gap-6 border-t border-line pt-10 lg:grid-cols-12 lg:gap-10"
        aria-labelledby="stack-title"
      >
        <h2 id="stack-title" className="display text-3xl md:text-4xl lg:col-span-4">
          Built with
        </h2>
        <ul className="display flex flex-wrap gap-x-8 gap-y-2 text-2xl md:text-3xl lg:col-span-8">
          {p.technologies_used.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <nav aria-label="Next project" className="mt-24 border-t border-line pt-10">
        <p className="dim text-sm">Next project</p>
        <Link
          to={`/projects/${next.slug}`}
          unstable_viewTransition
          className="display mt-2 inline-block text-5xl text-ink no-underline transition-colors hover:text-accent md:text-7xl"
        >
          {next.project_name}
        </Link>
      </nav>
    </article>
  );
};

export default ProjectDetail;
