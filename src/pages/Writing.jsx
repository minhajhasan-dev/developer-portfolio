import { Link } from "react-router-dom";
import posts from "../data/posts.json";
import { longDate } from "../posts";

const Writing = () => (
  <div className="mx-auto max-w-[84rem] px-5 pt-10 md:px-10 md:pt-16">
    <header className="max-w-4xl">
      <h1 className="display text-6xl md:text-8xl">
        <span className="line">
          <span>
            Notes from the <span className="accent">build</span>.
          </span>
        </span>
      </h1>
      <p className="dim measure enter mt-6 text-lg" style={{ "--d": "120ms" }}>
        How I build websites for restaurants and small businesses: ordering,
        opening hours, two languages and getting found, with the code from real
        projects.
      </p>
    </header>

    <ul className="mt-20 grid gap-12">
      {posts.map((p) => (
        <li key={p.slug} className="grid gap-4 border-t border-line pt-8 lg:grid-cols-12 lg:gap-10">
          <p className="dim text-sm lg:col-span-3">
            <time dateTime={p.published}>{longDate(p.published)}</time>
          </p>
          <div className="lg:col-span-9">
            <h2 className="display text-3xl md:text-5xl">
              <Link
                to={`/writing/${p.slug}`}
                unstable_viewTransition
                className="text-ink no-underline transition-colors hover:text-accent"
              >
                {p.title}
              </Link>
            </h2>
            <p className="dim measure mt-4">{p.description}</p>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export default Writing;
