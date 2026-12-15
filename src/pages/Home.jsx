import { Link } from "react-router-dom";
import PitchVideo from "../components/PitchVideo";
import Portrait from "../components/Portrait";
import PostList from "../components/PostList";
import ProjectCase from "../components/ProjectCase";
import posts from "../data/posts.json";
import projects from "../data/projects.json";

const stack = ["React", "Node.js", "Ruby on Rails", "Astro", "MongoDB", "Tailwind CSS", "Claude Code"];

const Home = () => {
  const featured = projects.slice(0, 3);

  return (
    <>
      {/* First viewport: the thesis. One statement, one action, work rising below. */}
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="parallax pointer-events-none absolute inset-0 -z-10">
        <div
          aria-hidden="true"
          className="enter-fade pointer-events-none absolute -right-6 bottom-0 -z-10 w-[min(50vw,16rem)] opacity-60 md:-left-6 md:right-auto md:w-[min(26vw,24rem)] md:opacity-75"
          style={{
            "--d": "300ms",
            WebkitMaskImage: "linear-gradient(to right, #000 62%, transparent 100%)",
            maskImage: "linear-gradient(to right, #000 62%, transparent 100%)",
          }}
        >
          <Portrait eager />
        </div>
        <div
          aria-hidden="true"
          className="dot-field enter-fade -right-24 -top-[4%] -z-10 h-[50%] w-[100%] opacity-35 md:-right-10 md:top-[8%] md:h-[78%] md:w-[58%] md:opacity-60"
          style={{ "--d": "500ms" }}
        />
        </div>

        <div className="mx-auto flex min-h-[calc(80svh-5rem)] max-w-[84rem] flex-col items-center justify-center px-5 pb-44 pt-10 md:pb-32 text-center md:px-10">
          <h1 className="display text-[clamp(2.3rem,8.2vw,6rem)]">
            <span className="line">
              <span style={{ "--d": "0ms" }}>I build full-stack</span>
            </span>
            <span className="line">
              <span style={{ "--d": "120ms" }}>
                products that <span className="accent">ship</span>.
              </span>
            </span>
          </h1>
          <p
            className="enter dim measure mt-8 text-lg md:text-xl"
            style={{ "--d": "260ms" }}
          >
            I’m Minhajul Hasan, a full-stack developer in Bangladesh. I build
            websites for restaurants, cafés and small businesses, working
            remotely with clients in the UK, Europe, the US, Canada and Australia.
          </p>
          <div
            className="enter mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4"
            style={{ "--d": "380ms" }}
          >
            <Link to="/projects" unstable_viewTransition className="pill pill-primary">
              Open my work
            </Link>
            <Link to="/services" unstable_viewTransition className="textlink tap">
              What I build
            </Link>
            <Link to="/resume" unstable_viewTransition className="textlink tap">
              Resume
            </Link>
          </div>
        </div>
      </section>

      {/* The 30-second pitch, right under the thesis */}
      <section id="pitch" className="mx-auto max-w-[84rem] px-5 md:px-10" aria-label="The 30-second pitch">
        <div className="mx-auto max-w-[60rem]">
          <PitchVideo />
        </div>
      </section>

      {/* Selected work */}
      <section className="mx-auto mt-28 max-w-[84rem] px-5 md:px-10" aria-labelledby="work-title">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
          <h2 id="work-title" className="display scroll-line text-4xl md:text-6xl">
            Recent work
          </h2>
          <Link to="/projects" unstable_viewTransition className="textlink tap">
            All projects
          </Link>
        </div>
        <div className="grid gap-28">
          {featured.map((p, i) => (
            <ProjectCase key={p.slug} project={p} flip={i % 2 === 1} eager={i === 0} />
          ))}
        </div>
      </section>

      {/* Latest writing */}
      <section className="mx-auto mt-40 max-w-[84rem] px-5 md:px-10" aria-labelledby="writing-title">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 id="writing-title" className="display scroll-line text-4xl md:text-6xl">
            Latest writing
          </h2>
          <Link to="/writing" unstable_viewTransition className="textlink tap">
            All writing
          </Link>
        </div>
        <PostList posts={posts.slice(0, 3)} headingLevel={3} compact />
      </section>

      {/* Stack */}
      <section className="mx-auto mt-40 max-w-[84rem] px-5 md:px-10" aria-labelledby="stack-title">
        <div className="dot-rule" aria-hidden="true" />
        <div className="grid gap-10 pt-12 lg:grid-cols-12">
          <h2 id="stack-title" className="display scroll-line text-4xl md:text-6xl lg:col-span-5">
            Whatever the project needs, end to end.
          </h2>
          <div className="lg:col-span-7">
            <ul className="display flex flex-wrap gap-x-8 gap-y-2 text-3xl md:text-5xl">
              {stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <Link to="/skills" unstable_viewTransition className="textlink tap">
                What I work with
              </Link>
              <Link to="/about-me" unstable_viewTransition className="textlink tap">
                About me
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
