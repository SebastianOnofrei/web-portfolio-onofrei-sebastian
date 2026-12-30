import { useEffect, useRef } from "react";
import { ScrollTrigger } from "../../utils/motion";
import "./ElasticPanels.css";

// Panels side by side: the active one grows, the others squeeze.
// Mouse and keyboard pick a panel directly. On touch the panels open one by
// one as the page scrolls, until the visitor taps one.
// `items`: [{ id, label, color?, content }], `onSelect` runs on a click on the
// panel that is already open.
const ElasticPanels = ({ items, active, onActive, onSelect, className }) => {
  const root = useRef(null);
  const picked = useRef(false);
  const count = items.length;

  useEffect(() => {
    if (!window.matchMedia("(max-width: 767px), (hover: none)").matches) return;
    const trigger = ScrollTrigger.create({
      trigger: root.current,
      start: "top 45%",
      end: "bottom 65%",
      onUpdate: ({ progress }) => {
        if (picked.current) return;
        onActive(Math.min(count - 1, Math.floor(progress * count)));
      },
    });
    return () => trigger.kill();
  }, [count, onActive]);

  const pick = (i) => {
    picked.current = true;
    onActive(i);
  };

  return (
    <ul className={`panels ${className ?? ""}`} ref={root}>
      {items.map((item, i) => (
        <li
          key={item.id}
          className={i === active ? "panel is-active" : "panel"}
          style={{ "--c": item.color }}
          onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
        >
          {item.content}
          <button
            type="button"
            className="panel__hit"
            data-cursor={onSelect ? "hand" : undefined}
            aria-label={item.label}
            aria-expanded={onSelect ? undefined : i === active}
            aria-haspopup={onSelect ? "dialog" : undefined}
            onFocus={(e) => e.target.matches(":focus-visible") && pick(i)}
            onClick={() => (i === active ? onSelect?.(i) : pick(i))}
          />
        </li>
      ))}
    </ul>
  );
};

export default ElasticPanels;
