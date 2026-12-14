import PostList from "../components/PostList";
import posts from "../data/posts.json";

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

    <PostList posts={posts} className="mt-20" />
  </div>
);

export default Writing;
