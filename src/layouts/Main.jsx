import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import useReveal from "../hooks/useReveal";
import useSeo from "../hooks/useSeo";

const Main = () => {
  const { pathname, hash } = useLocation();
  useSeo();
  useReveal(pathname);

  // New page: start at the top, unless the link points at a section.
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-[color:var(--accent-ink)]"
      >
        Skip to content
      </a>
      <div className="progress" aria-hidden="true" />
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Main;
