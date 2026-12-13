import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const links = [
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "Services" },
  { to: "/writing", label: "Writing" },
  { to: "/about-me", label: "About" },
  { to: "/skills", label: "Skills" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="vt-header relative z-20 mx-auto flex max-w-[84rem] items-center justify-between gap-4 px-5 py-5 md:px-10">
      <NavLink to="/" unstable_viewTransition className="display whitespace-nowrap text-xl text-ink no-underline md:text-2xl">
        Minhajul Hasan
      </NavLink>

      <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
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
          type="button"
          className="pill pill-quiet md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute left-5 right-5 top-full flex flex-col gap-1 rounded-2xl border border-line bg-bg p-4 md:hidden"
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
