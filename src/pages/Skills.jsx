import groups from "../data/skills.json";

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
