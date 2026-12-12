import { FiMoon, FiSun } from "react-icons/fi";

// The page's theme lives on <html data-theme>, set before first paint by
// the script in index.html. The icon is chosen in CSS, so the HTML is the
// same whether it was rendered at build time or in the browser.
const ThemeToggle = () => {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "dark" ? "#0b0a14" : "#f4efe6");
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable: the choice just lasts for this visit */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="grid size-11 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink"
    >
      <FiSun size={18} className="theme-icon-sun" aria-hidden="true" />
      <FiMoon size={18} className="theme-icon-moon" aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
