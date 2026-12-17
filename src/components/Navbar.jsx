import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const links = [
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/writing", label: "Writing" },
  { to: "/about-me", label: "About" },
  { to: "/skills", label: "Skills" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const toggleRef = useRef(null);
  const menuRef = useRef(null);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  // While it's open, Escape closes it (and returns focus to the toggle), and
  // so does a tap or click anywhere outside it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointer = (e) => {
      if (menuRef.current?.contains(e.target) || toggleRef.current?.contains(e.target)) return;
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header className="vt-header relative z-20 mx-auto flex max-w-[84rem] items-center justify-between gap-4 px-5 py-5 md:px-10">
      <NavLink to="/" unstable_viewTransition className="display whitespace-nowrap text-xl text-ink no-underline md:text-2xl">
        Minhajul Hasan
      </NavLink>

      <nav aria-label="Main" className="hidden items-center gap-5 lg:flex lg:gap-8">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} unstable_viewTransition className="navlink">
            {l.label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <ThemeToggle />
        <a href="#contact" className="pill pill-primary hidden sm:inline-flex">
          Contact
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="pill pill-quiet lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          ref={menuRef}
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute left-5 right-5 top-full flex flex-col gap-1 rounded-2xl border border-line bg-bg p-4 lg:hidden"
        >
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} unstable_viewTransition className="navlink py-3 text-lg">
              {l.label}
            </NavLink>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="navlink py-3 text-lg">
            Contact
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
