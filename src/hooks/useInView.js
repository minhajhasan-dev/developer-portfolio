import { useEffect, useRef, useState } from "react";

// inView: element is in the middle band of the viewport.
// near: element is within roughly one screen of the viewport (used to load heavy assets late).
export default function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const mid = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "-30% 0px -30% 0px" }
    );
    const far = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          far.disconnect();
        }
      },
      { rootMargin: "100% 0px 100% 0px" }
    );
    mid.observe(el);
    far.observe(el);
    return () => {
      mid.disconnect();
      far.disconnect();
    };
  }, []);

  return [ref, inView, near];
}
