// Article bodies, keyed by slug. Each file in this folder exports the body of
// one article; its title, dates and description live in src/data/posts.json.
const modules = import.meta.glob("./*.jsx", { eager: true });

export const bodies = Object.fromEntries(
  Object.entries(modules).map(([file, mod]) => [file.slice(2, -4), mod.default])
);

// "2026-12-13" -> "13 December 2026", the same at build time and in the browser.
export const longDate = (date) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
