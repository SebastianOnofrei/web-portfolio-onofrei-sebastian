import { useEffect } from "react";
import { gsap, prefersStill } from "../../utils/motion";
import "./Cursor.css";

const LINKS = "a, button, summary, [role='button']";
const FIELDS = "input, textarea, [contenteditable='true']";

// The hands are based on Lucide's icons (ISC license). A path with
// stroke="none" only fills the gaps between the fingers.
const SHAPES = {
  arrow: '<path d="M4 3.5 19.5 10.5 12.6 12.9 9.9 19.8Z"/>',
  point:
    '<path d="M18 11v-1a2 2 0 0 0-4 0"/><path d="M14 10V9a2 2 0 0 0-4 0v1"/><path d="M10 9.5V4a2 2 0 0 0-4 0v10"/><path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/><path stroke="none" d="M7 12.5h9v5H7z"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/><path stroke="none" d="M7 9h11.5v8H7z"/>',
  fist: '<path d="M18 11.5V9a2 2 0 0 0-4 0v1.4"/><path d="M14 10V8a2 2 0 0 0-4 0v2"/><path d="M10 9.9V9a2 2 0 0 0-4 0v5"/><path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8 2 2 0 1 1 4 0"/><path stroke="none" d="M6 10.5h12.5v7H6z"/>',
  text: '<path fill="none" d="M8.5 3c2 0 3.5.6 3.5 2 0-1.4 1.5-2 3.5-2M12 5v14M8.5 21c2 0 3.5-.6 3.5-2 0 1.4 1.5 2 3.5 2"/>',
};

const draw = (name) =>
  `<svg class="cursor__shape cursor__shape--${name}" viewBox="-2 -2 28 28"><g class="cursor__edge">${SHAPES[name]}</g><g class="cursor__ink">${SHAPES[name]}</g></svg>`;

// A drawn set in place of the system cursors: an arrow, a pointing finger on
// links and an I-beam in text fields. Anything with `data-cursor="hand"` gets
// an open hand, which closes while the button is held.
// Mouse only: touch and reduced-motion visitors keep the system cursor.
const Cursor = () => {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches || prefersStill()) return;

    const html = document.documentElement;
    const root = document.createElement("div");
    root.className = "cursor";
    root.setAttribute("aria-hidden", "true");
    root.innerHTML = `<div class="cursor__at">${Object.keys(SHAPES).map(draw).join("")}</div>`;
    const at = root.firstElementChild;

    const mouse = { x: 0, y: 0 };
    let shown = false;
    let down = false;
    let target = null;

    const update = () => {
      let shape = "arrow";
      if (target?.closest("[data-cursor='hand']")) {
        shape = down ? "fist" : "hand";
      } else if (target?.closest(FIELDS)) shape = "text";
      else if (target?.closest(LINKS)) shape = "point";
      root.dataset.shape = shape;
      root.classList.toggle("is-shown", shown);
      root.classList.toggle("is-down", down);
    };
    const readAgain = () => {
      if (!shown || down) return;
      target = document.elementFromPoint(mouse.x, mouse.y);
      update();
    };

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      at.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
      target = e.target instanceof Element ? e.target : null;
      shown = true;
      html.classList.add("has-cursor");
      update();
    };
    const onDown = (e) => {
      if (e.pointerType === "mouse") down = true;
      else {
        // a finger on a touch laptop: give the system cursor back
        shown = false;
        html.classList.remove("has-cursor");
      }
      update();
    };
    const onUp = () => {
      down = false;
      update();
    };
    const onLeave = () => {
      shown = false;
      update();
    };

    // An open dialog covers the whole page, so the cursor moves into it
    const follow = () => {
      const host = document.querySelector("dialog[open]") ?? document.body;
      if (root.parentNode === host) return;
      host.append(root);
      readAgain();
    };

    update();
    gsap.ticker.add(follow);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    window.addEventListener("scroll", readAgain, { passive: true });
    html.addEventListener("pointerleave", onLeave);

    return () => {
      gsap.ticker.remove(follow);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("scroll", readAgain);
      html.removeEventListener("pointerleave", onLeave);
      html.classList.remove("has-cursor");
      root.remove();
    };
  }, []);

  return null;
};

export default Cursor;
