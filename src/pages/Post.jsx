import PropTypes from "prop-types";
import { Link, useParams } from "react-router-dom";
import posts from "../data/posts.json";
import projects from "../data/projects.json";
import { bodies, longDate } from "../posts";

// Colours the one word chosen in posts.json ("accent"), per the one-word rule.
const Title = ({ title, accent }) => {
  const i = accent ? title.indexOf(accent) : -1;
  if (i === -1) return title;
  return (
    <>
      {title.slice(0, i)}
      <span className="accent">{accent}</span>
      {title.slice(i + accent.length)}
    </>
  );
};
Title.propTypes = { title: PropTypes.string.isRequired, accent: PropTypes.string };

const Post = () => {
  const { slug } = useParams();
  const index = posts.findIndex((p) => p.slug === slug);
  const Body = bodies[slug];

  if (index === -1 || !Body) {
    return (
      <div className="mx-auto max-w-[84rem] px-5 pt-16 md:px-10">
        <h1 className="display text-5xl md:text-7xl">
          Article <span className="accent">not found</span>.
        </h1>
        <Link to="/writing" unstable_viewTransition className="pill pill-primary mt-8">
          All writing
        </Link>
      </div>
    );
  }

  const p = posts[index];
  const project = projects.find((x) => x.slug === p.project);
  const next = posts.length > 1 ? posts[(index + 1) % posts.length] : null;

  return (
    <article className="mx-auto max-w-[84rem] px-5 pt-10 md:px-10 md:pt-16">
      <Link to="/writing" unstable_viewTransition className="textlink tap text-sm">
        All writing
      </Link>

      <header className="mt-10 max-w-5xl">
        <p className="dim text-sm">
          By Minhajul Hasan · <time dateTime={p.published}>{longDate(p.published)}</time>
          {p.updated !== p.published && (
            <>
              {" · Updated "}
              <time dateTime={p.updated}>{longDate(p.updated)}</time>
            </>
          )}
        </p>
        <h1 className="display mt-3 text-4xl sm:text-5xl md:text-6xl">
          <span className="line">
            <span>
              <Title title={p.title} accent={p.accent} />
            </span>
          </span>
        </h1>
        <p className="measure mt-8 text-lg md:text-xl">{p.description}</p>
      </header>

      <div className="post mt-14 border-t border-line pt-10">
        <Body />
      </div>

      <footer className="mt-24 grid gap-10 border-t border-line pt-10 md:grid-cols-2">
        {project && (
          <div>
            <p className="dim text-sm">From the project</p>
            <Link
              to={`/projects/${project.slug}`}
              unstable_viewTransition
              className="display mt-2 inline-block text-4xl text-ink no-underline transition-colors hover:text-accent md:text-5xl"
            >
              {project.project_name}
            </Link>
          </div>
        )}
        {next && (
          <div>
            <p className="dim text-sm">Next article</p>
            <Link
              to={`/writing/${next.slug}`}
              unstable_viewTransition
              className="display mt-2 inline-block text-3xl text-ink no-underline transition-colors hover:text-accent md:text-4xl"
            >
              {next.title}
            </Link>
          </div>
        )}
      </footer>
    </article>
  );
};

export default Post;
