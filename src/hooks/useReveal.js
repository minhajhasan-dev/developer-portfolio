import { useEffect } from "react";

// Headings with .scroll-line unmask as they scroll into view.
// Nothing is hidden until the visitor actually scrolls: then only headings
// still below the screen are marked "pending" and revealed on arrival.
// Renderers that never scroll (search engines, screenshot tools) always
// see every heading.
export default function useReveal(key) {
  useEffect(() => {
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.dataset.reveal = "in";
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    const arm = () => {
      for (const el of document.querySelectorAll(".scroll-line")) {
        if (!el.dataset.reveal && el.getBoundingClientRect().top > window.innerHeight) {
          el.dataset.reveal = "pending";
          io.observe(el);
        }
      }
    };
    window.addEventListener("scroll", arm, { once: true, passive: true });
    return () => {
      window.removeEventListener("scroll", arm);
      io.disconnect();
    };
  }, [key]);
}
