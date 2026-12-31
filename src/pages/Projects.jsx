import ProjectCase from "../components/ProjectCase";
import projects from "../data/projects.json";

const Projects = () => {
  return (
    <div className="mx-auto max-w-[84rem] px-5 pt-10 md:px-10 md:pt-16">
      <header className="max-w-4xl">
        <h1 className="display text-6xl md:text-8xl">
        <span className="line">
          <span>
          Projects, <span className="accent">live</span>.
        </span>
        </span>
      </h1>
        <p className="dim measure enter mt-6 text-lg" style={{ "--d": "120ms" }}>
          A coffee shop, a website for a handmade boutique, an AI assistant for
          a dog salon, a quote and invoice app, a guesthouse website, a table
          booking app and two restaurant websites, all live on the web. All are
          concepts. The boutique and the restaurants are real, but these aren’t
          their official sites. The roastery, the salon, the guesthouse and the
          businesses in the quote and booking apps are made up.
          Hover over a project, or scroll to it, to bring it into colour.
        </p>
      </header>

      <div className="mt-20 grid gap-28 md:mt-28">
        {projects.map((p, i) => (
          <ProjectCase key={p.slug} project={p} flip={i % 2 === 1} eager={i === 0} headingLevel={2} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
