import PropTypes from "prop-types";

// A code sample in an article. Focusable so keyboard users can scroll it.
const CodeBlock = ({ code, label }) => (
  <pre tabIndex={0} aria-label={label}>
    <code>{code.trimEnd()}</code>
  </pre>
);

CodeBlock.propTypes = {
  code: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
};

export default CodeBlock;
