import Portrait from "../components/Portrait";

const facts = [
  [
    "Introduction",
    "I’m a skilled full-stack developer building across the whole stack. Proficient in HTML, CSS, Tailwind CSS, JavaScript, and React, I create dynamic, responsive web applications. With a solid foundation in Node.js, Express.js, MongoDB, and Firebase, I seamlessly integrate robust backend systems. Let’s collaborate to turn your ideas into impactful web applications!",
  ],
  [
    "Diploma in Engineering",
    "Graduated from Faridpur Polytechnic Institute as an Electrical Engineer.",
  ],
  [
    "Complete Web Development Course",
    "Graduated from Programming Hero as a Complete Web Developer.",
  ],
  [
    "Always learning",
    "I am constantly working on learning new technologies & following industry trends.",
  ],
  [
    "Love working in team",
    "I enjoy working in a team environment, but I can also work independently.",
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
        Full-stack developer, available for remote work with clients in the
        UK, Europe and the US.
      </p>
    </header>

    <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
      <figure className="lg:col-span-4 lg:order-2">
        <Portrait resolve eager />
      </figure>

      <dl className="grid gap-10 lg:col-span-8 lg:order-1">
        {facts.map(([title, text]) => (
          <div key={title} className="grid gap-2 border-t border-line pt-6 md:grid-cols-12 md:gap-8">
            <dt className="display text-2xl md:col-span-4">{title}</dt>
            <dd className="measure md:col-span-8">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  </div>
);

export default AboutMe;
