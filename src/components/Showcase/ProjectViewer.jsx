import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { gsap, prefersStill } from "../../utils/motion";
import SplitLetters from "../SplitLetters/SplitLetters";
import "./ProjectViewer.css";

const MOVE = { duration: 1.15, ease: "expo.inOut" };

// The new sheet slides over; whatever was there sinks back behind it.
const slideIn = (tl, sheet, dir) => {
  tl.fromTo(
    sheet,
    { yPercent: dir * 100, borderRadius: 48 },
    { yPercent: 0, borderRadius: 0, ...MOVE },
    0,
  )
    .from(
      sheet.querySelector(".sheet__image"),
      { yPercent: dir * -32, scale: 1.2, duration: 1.25, ease: "expo.inOut" },
      0,
    )
    .from(
      sheet.querySelectorAll(".letter"),
      { yPercent: 115, duration: 0.8, ease: "expo.out", stagger: 0.02 },
      0.55,
    );

  const details = sheet.querySelectorAll(".sheet__details > *");
  if (details.length) {
    tl.from(
      details,
      { y: 30, opacity: 0, duration: 0.7, ease: "expo.out", stagger: 0.06 },
      0.75,
    );
  }
};

// The page itself, scaled around the part that is on screen right now.
const pageSunk = () => ({
  y: -0.24 * window.innerHeight,
  scale: 0.86,
  rotation: -2,
  transformOrigin: `50% ${window.scrollY + window.innerHeight / 2}px`,
});

// Full-screen project pages, stacked like sheets of paper.
const ProjectViewer = ({ projects, start, onClosed }) => {
  const [view, setView] = useState({ index: start, previous: null, dir: 1 });
  const dialog = useRef(null);
  const busy = useRef(false);
  const { index, previous, dir } = view;
  const count = projects.length;
  const wrap = (i) => (i + count) % count;

  const go = useCallback(
    (step) => {
      if (busy.current) return;
      setView((v) => ({
        index: (v.index + step + count) % count,
        previous: prefersStill() ? null : v.index,
        dir: step,
      }));
    },
    [count],
  );

  // Open once: lock the page and slide the first sheet over it.
  useLayoutEffect(() => {
    const el = dialog.current;
    const html = document.documentElement;
    const page = document.getElementById("root");
    const scrollbar = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    html.style.paddingRight = `${scrollbar}px`;
    html.style.backgroundColor = "var(--black)";
    el.showModal();
    el.querySelector(".viewer__close").focus();

    const ctx = gsap.context(() => {
      if (prefersStill()) return;
      busy.current = true;
      const tl = gsap.timeline({
        onComplete: () => {
          busy.current = false;
          // the page is hidden now: plain black behind the sheets
          el.style.backgroundColor = "var(--black)";
          gsap.set(page, { clearProps: "transform,transformOrigin" });
        },
      });
      slideIn(tl, el.querySelector(".sheet"), 1);
      tl.fromTo(
        page,
        {
          y: 0,
          scale: 1,
          rotation: 0,
          transformOrigin: pageSunk().transformOrigin,
        },
        { ...pageSunk(), ...MOVE },
        0,
      ).from(
        ".viewer__nav > *",
        { y: 90, duration: 0.8, ease: "expo.out", stagger: 0.06 },
        0.6,
      );
    }, dialog);

    return () => {
      ctx.revert();
      gsap.killTweensOf(page);
      gsap.set(page, { clearProps: "transform,transformOrigin" });
      busy.current = false;
      html.style.overflow = "";
      html.style.paddingRight = "";
      html.style.backgroundColor = "";
      el.style.backgroundColor = "";
      el.close();
    };
  }, []);

  // Every later change: new sheet over the old one.
  useLayoutEffect(() => {
    if (previous === null) return;
    const el = dialog.current;
    busy.current = true;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          busy.current = false;
          setView((v) => ({ ...v, previous: null }));
        },
      });
      slideIn(tl, el.querySelector(".sheet.is-current"), dir);
      tl.to(
        el.querySelector(".sheet:not(.is-current)"),
        {
          yPercent: dir * -24,
          scale: 0.86,
          rotation: dir * -2,
          opacity: 0.35,
          ...MOVE,
        },
        0,
      );
    }, dialog);
    return () => ctx.revert();
  }, [index, previous, dir]);

  const close = useCallback(() => {
    if (busy.current) return;
    if (prefersStill()) {
      onClosed(index);
      return;
    }
    busy.current = true;
    const el = dialog.current;
    const page = document.getElementById("root");
    el.style.backgroundColor = "";
    gsap
      .timeline({ onComplete: () => onClosed(index) })
      .to(".viewer__nav > *", { y: 90, duration: 0.4, ease: "power3.in" }, 0)
      .to(
        el.querySelector(".sheet.is-current"),
        { yPercent: 100, borderRadius: 48, ...MOVE },
        0,
      )
      .fromTo(page, pageSunk(), { y: 0, scale: 1, rotation: 0, ...MOVE }, 0);
  }, [index, onClosed]);

  useEffect(() => {
    const el = dialog.current;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    const onCancel = (e) => {
      e.preventDefault();
      close();
    };
    // The browser may force the dialog shut (Escape pressed twice)
    const onForced = () => !el.open && onClosed(index);
    el.addEventListener("keydown", onKey);
    el.addEventListener("cancel", onCancel);
    el.addEventListener("close", onForced);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("cancel", onCancel);
      el.removeEventListener("close", onForced);
    };
  }, [go, close, onClosed, index]);

  const sheets = previous === null ? [index] : [previous, index];
  const next = projects[wrap(index + 1)];

  return createPortal(
    <dialog className="viewer" ref={dialog} aria-label="Project">
      <p className="visually-hidden" aria-live="polite">
        {projects[index].title}
      </p>
      {sheets.map((i) => {
        const p = projects[i];
        return (
          <article
            className={`sheet ${i === index ? "is-current" : ""} ${p.ready ? "has-details" : ""}`}
            key={p.id}
            aria-hidden={i !== index}
          >
            <img
              className="sheet__image"
              src={p.image}
              alt={`Screenshot of ${p.title}`}
            />
            <div className="sheet__body">
              <h2 aria-label={p.title}>
                <SplitLetters text={p.title} />
              </h2>
              {p.ready && (
                <div className="sheet__details">
                  <p>{p.description}</p>
                  <ul>
                    {p.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                  <a href={p.link} target="_blank" rel="noopener noreferrer">
                    See it live ↗
                  </a>
                </div>
              )}
            </div>
          </article>
        );
      })}
      <nav className="viewer__nav" aria-label="Projects">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous project"
        >
          ←
        </button>
        <button type="button" className="viewer__close" onClick={close}>
          Close
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={`Next project: ${next.title}`}
        >
          <span>{next.title}</span> →
        </button>
      </nav>
    </dialog>,
    document.body,
  );
};

export default ProjectViewer;
