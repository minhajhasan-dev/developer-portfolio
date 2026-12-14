import PropTypes from "prop-types";
import useInView from "../hooks/useInView";

// A tonal photo that dissolves into pink halftone dots at the shoulders.
// With `resolve`, it comes into full colour on hover or when scrolled to.
const Portrait = ({ resolve = false, eager = false, className = "" }) => {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      data-inview={inView}
      data-resolve={resolve}
      className={`portrait ${className}`}
    >
      <div aria-hidden="true" className="portrait-fade">
        <div
          className="dots"
          style={{
            "--dots": "url(/work/portrait-dots.webp)",
            "--dots-ink": "url(/work/portrait-dots-ink.webp)",
          }}
        />
      </div>
      <img
        src="/minhaj.webp"
        alt={resolve ? "Minhajul Hasan" : ""}
        width="490"
        height="509"
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </div>
  );
};

Portrait.propTypes = {
  resolve: PropTypes.bool,
  eager: PropTypes.bool,
  className: PropTypes.string,
};

export default Portrait;
