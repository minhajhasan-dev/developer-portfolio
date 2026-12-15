import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { longDate } from "../posts";

// Articles as rows: date on the left, title and description on the right.
// Used by the Writing page and, compact (smaller titles, no description), by
// the home page.
const PostList = ({ posts, headingLevel = 2, compact = false, className = "" }) => {
  const Heading = `h${headingLevel}`;
  return (
    <ul className={`grid ${compact ? "gap-8" : "gap-12"} ${className}`}>
      {posts.map((p) => (
        <li key={p.slug} className="grid gap-4 border-t border-line pt-8 lg:grid-cols-12 lg:gap-10">
          <p className="dim text-sm lg:col-span-3">
            <time dateTime={p.published}>{longDate(p.published)}</time>
          </p>
          <div className="lg:col-span-9">
            <Heading className={`display ${compact ? "text-2xl md:text-4xl" : "text-3xl md:text-5xl"}`}>
              <Link
                to={`/writing/${p.slug}`}
                unstable_viewTransition
                className="text-ink no-underline transition-colors hover:text-accent"
              >
                {p.title}
              </Link>
            </Heading>
            {!compact && <p className="dim measure mt-4">{p.description}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
};

PostList.propTypes = {
  posts: PropTypes.arrayOf(
    PropTypes.shape({
      slug: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      published: PropTypes.string.isRequired,
    })
  ).isRequired,
  headingLevel: PropTypes.oneOf([2, 3]),
  compact: PropTypes.bool,
  className: PropTypes.string,
};

export default PostList;
