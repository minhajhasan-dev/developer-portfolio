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
          Two concept websites for restaurants in Cyprus, both live on the
          web. I built them as pitches to the owners, so they aren’t the
          restaurants’ official sites. Hover over a project, or scroll to it,
          to bring it into colour.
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
