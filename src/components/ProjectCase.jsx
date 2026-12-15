import PropTypes from "prop-types";
import { useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import useInView from "../hooks/useInView";

// One project: a halftone image that resolves to full colour on hover,
// focus, or when it reaches the middle of the screen.
const ProjectCase = ({ project, flip = false, eager = false, headingLevel = 3 }) => {
  const Heading = `h${headingLevel}`;
  const [ref, inView, near] = useInView();
  const frameRef = useRef(null);

  // The colour spreads outward from where the pointer came in.
  const onEnter = (e) => {
    const frame = frameRef.current;
    if (!frame || e.pointerType === "touch") return;
    const r = frame.getBoundingClientRect();
    const pct = (v, size) => Math.min(100, Math.max(0, (v / size) * 100));
    frame.style.setProperty("--mx", `${pct(e.clientX - r.left, r.width)}%`);
    frame.style.setProperty("--my", `${pct(e.clientY - r.top, r.height)}%`);
  };
  const { slug, project_name, description, technologies_used, image, image_alt, live_link, github_link } =
    project;

  return (
    <article
      ref={ref}
      data-inview={inView}
      onPointerEnter={onEnter}
      className="case grid items-end gap-6 lg:grid-cols-12 lg:gap-10"
    >
      <a
        href={live_link}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className={`block lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
      >
        <div className="case-frame" ref={frameRef}>
          <div
            className="dots"
            aria-hidden="true"
            style={
              near
                ? {
                    "--dots": `url(/work/${slug}-dots.webp)`,
                    "--dots-ink": `url(/work/${slug}-dots-ink.webp)`,
                  }
                : undefined
            }
          />
          <img
            src={image}
            alt={image_alt}
            width="1200"
            height="700"
            loading={eager ? "eager" : "lazy"}
            decoding="async"
          />
        </div>
      </a>

      <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <p className="dim mb-3 text-sm">{technologies_used.join(" · ")}</p>
        <Heading className="display text-4xl md:text-5xl">
          <Link
            to={`/projects/${slug}`}
            unstable_viewTransition
            className="text-ink no-underline transition-colors hover:text-accent"
          >
            {project_name}
          </Link>
        </Heading>
        <p className="dim measure mt-4">{description}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={live_link}
            target="_blank"
            rel="noopener noreferrer"
            className="pill pill-primary"
            aria-label={`Open live site: ${project_name} (opens in a new tab)`}
          >
            Open live site <FiArrowUpRight aria-hidden="true" />
          </a>
          <Link to={`/projects/${slug}`} unstable_viewTransition className="textlink tap">
            Case study<span className="sr-only">: {project_name}</span>
          </Link>
          {github_link && (
            <a
              href={github_link}
              target="_blank"
              rel="noopener noreferrer"
              className="textlink tap"
              aria-label={`Source on GitHub: ${project_name} (opens in a new tab)`}
            >
              Source on GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

ProjectCase.propTypes = {
  project: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    project_name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    technologies_used: PropTypes.arrayOf(PropTypes.string).isRequired,
    image: PropTypes.string.isRequired,
    image_alt: PropTypes.string,
    live_link: PropTypes.string.isRequired,
    github_link: PropTypes.string,
  }).isRequired,
  flip: PropTypes.bool,
  eager: PropTypes.bool,
  headingLevel: PropTypes.oneOf([2, 3]),
};

export default ProjectCase;
