import PropTypes from "prop-types";
import { useEffect, useId, useState } from "react";

// A checklist the reader can tick off, with a running score. Ticks are kept
// in this browser only (localStorage), so a reload keeps them.
const Checklist = ({ id: storeId, title, groups, verdicts }) => {
  const id = useId();
  const items = groups.flatMap((g) => g.items);
  const [done, setDone] = useState(() => new Set());

  // Restore after mount, so the pre-rendered HTML and the first render match.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(`checklist:${storeId}`) || "[]");
      if (Array.isArray(saved)) setDone(new Set(saved.filter((x) => items.includes(x))));
    } catch {
      /* private mode or bad data: start empty */
    }
    // items come from props that never change on a page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storeId]);

  const toggle = (item) => {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      try {
        localStorage.setItem(`checklist:${storeId}`, JSON.stringify([...next]));
      } catch {
        /* storage unavailable: the score still works for this visit */
      }
      return next;
    });
  };

  const score = done.size;
  const verdict = verdicts.find((v) => score >= v.min)?.text;

  return (
    <form className="calc checklist" onSubmit={(e) => e.preventDefault()} aria-labelledby={`${id}-title`}>
      <p id={`${id}-title`} className="display text-3xl">
        {title}
      </p>
      {groups.map((g, gi) => (
        <fieldset key={g.name} className="checklist-group">
          <legend className="calc-label">{g.name}</legend>
          <ul>
            {g.items.map((item, ii) => (
              <li key={item}>
                <input
                  id={`${id}-${gi}-${ii}`}
                  type="checkbox"
                  checked={done.has(item)}
                  onChange={() => toggle(item)}
                />
                <label htmlFor={`${id}-${gi}-${ii}`}>{item}</label>
              </li>
            ))}
          </ul>
        </fieldset>
      ))}
      <output className="calc-result" aria-live="polite">
        <span>
          Your website has <strong>{score}</strong> of <strong>{items.length}</strong>.
        </span>
        {verdict && <span>{verdict}</span>}
      </output>
      <p className="calc-note">Your ticks stay in this browser. Nothing is sent anywhere.</p>
    </form>
  );
};

Checklist.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  groups: PropTypes.arrayOf(
    PropTypes.shape({ name: PropTypes.string.isRequired, items: PropTypes.arrayOf(PropTypes.string).isRequired })
  ).isRequired,
  // Highest min first; the first one the score reaches is shown.
  verdicts: PropTypes.arrayOf(PropTypes.shape({ min: PropTypes.number.isRequired, text: PropTypes.string.isRequired }))
    .isRequired,
};

export default Checklist;
