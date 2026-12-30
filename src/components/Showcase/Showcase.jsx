import { useState, useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ShowcaseWall from "./ShowcaseWall";
import "./Showcase.css";
import chateau from "../../assets/chateau.png";
import bolt from "../../assets/bolt-redesign.png";
import fyrre from "../../assets/fyrre.png";
import velvety from "../../assets/velvety.png";

// Set `ready: true` once skills, description and link are real.
// Until then only the title and the image are shown.
const PROJECTS = [
  {
    id: "comenzi",
    title: "Chateau Excellence",
    image: chateau,
    ready: false,
    skills: ["React", "Node.js", "PostgreSQL"],
    description:
      "Descrie aici problema, rolul tău, o decizie tehnică dificilă și rezultatul obținut.",
    link: "https://example.com",
  },
  {
    id: "analytics",
    title: "Bolt Redesign",
    image: bolt,
    ready: false,
    skills: ["Next.js", "ClickHouse", "D3"],
    description:
      "Descrie aici problema, rolul tău, o decizie tehnică dificilă și rezultatul obținut.",
    link: "https://example.com",
  },
  {
    id: "chat",
    title: "Fyrre Magazine",
    image: fyrre,
    ready: false,
    skills: ["WebSocket", "Redis", "TypeScript"],
    description:
      "Descrie aici problema, rolul tău, o decizie tehnică dificilă și rezultatul obținut.",
    link: "https://example.com",
  },
  {
    id: "rezervari",
    title: "Velvety",
    image: velvety,
    ready: false,
    skills: ["NestJS", "Stripe", "Docker"],
    description:
      "Descrie aici problema, rolul tău, o decizie tehnică dificilă și rezultatul obținut.",
    link: "https://example.com",
  },
];

const IMAGES = PROJECTS.map((p) => p.image);
const N = PROJECTS.length;
const wrap = (i) => (i + N) % N;
const calm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Showcase() {
  const [open, setOpen] = useState(null);
  const [active, setActive] = useState(null);
  const root = useRef(null);
  const preview = useRef(null);
  const move = useRef(null);
  const last = useRef(null);
  const closeBtn = useRef(null);
  const isOpen = open !== null;
  const project = isOpen ? PROJECTS[open] : null;

  const go = (step) => setOpen((i) => wrap(i + step));
  const close = () => setOpen(null);
  const show = (i) => {
    last.current = i;
    setActive(null);
    setOpen(i);
  };

  // Animațiile de intrare: lista, apoi fiecare proiect deschis
  useLayoutEffect(() => {
    if (calm()) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-reveal]", {
        yPercent: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power4.out",
        stagger: 0.07,
      });
    }, root);
    return () => ctx.revert();
  }, [open]);

  // Imaginea care urmărește cursorul, cu mică întârziere
  useEffect(() => {
    if (isOpen) return;
    const el = preview.current;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const opts = { duration: calm() ? 0 : 0.6, ease: "power3" };
    const x = gsap.quickTo(el, "x", opts);
    const y = gsap.quickTo(el, "y", opts);
    const r = gsap.quickTo(el, "rotation", opts);
    move.current = (e) => {
      x(e.clientX);
      y(e.clientY);
      r(calm() ? 0 : gsap.utils.clamp(-8, 8, e.movementX * 0.6));
    };
    return () => gsap.killTweensOf(el);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      if (last.current !== null) {
        const rows = root.current.querySelectorAll(".index__row");
        rows[last.current].focus({ preventScroll: true });
      }
      return;
    }
    closeBtn.current.focus({ preventScroll: true });
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  // La focus din tastatură, imaginea apare în dreapta rândului
  const onFocus = (e, i) => {
    if (!e.target.matches(":focus-visible")) return;
    const box = e.target.getBoundingClientRect();
    setActive(i);
    move.current?.({
      clientX: box.right - 220,
      clientY: box.top + box.height / 2,
      movementX: 0,
    });
  };

  return (
    <section className="showcase-section" id="showcase">
      <ShowcaseWall images={IMAGES} />
      <div ref={root} className="showcase">
        {!project ? (
          <div className="index" onPointerMove={(e) => move.current?.(e)}>
            <ul
              className={
                active === null ? "index__list" : "index__list is-hovering"
              }
            >
              {PROJECTS.map((p, i) => (
                <li key={p.id}>
                  <button
                    className={
                      active === i ? "index__row is-active" : "index__row"
                    }
                    onClick={() => show(i)}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== "mouse") return;
                      if (active === null)
                        gsap.set(preview.current, {
                          x: e.clientX,
                          y: e.clientY,
                        });
                      setActive(i);
                    }}
                    onPointerLeave={() => setActive(null)}
                    onFocus={(e) => onFocus(e, i)}
                    onBlur={() => setActive(null)}
                  >
                    <span className="index__inner" data-reveal>
                      <span className="index__title">{p.title}</span>
                      <span className="index__tech">
                        {p.ready ? p.skills.join(", ") : "View project"}
                      </span>
                      <img className="index__thumb" src={p.image} alt="" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <div
              ref={preview}
              className={active === null ? "preview" : "preview is-visible"}
              aria-hidden="true"
            >
              {PROJECTS.map((p, i) => (
                <img
                  key={p.id}
                  src={p.image}
                  alt=""
                  className={active === i ? "is-active" : ""}
                />
              ))}
            </div>
          </div>
        ) : (
          <article className="detail">
            <button
              ref={closeBtn}
              className="detail__close"
              onClick={close}
              aria-label="Close project"
            >
              ✕
            </button>
            <h2 className="detail__title" data-reveal>
              {project.title}
            </h2>
            <div
              className={
                project.ready ? "detail__grid" : "detail__grid is-image-only"
              }
            >
              <img
                className="detail__image"
                data-reveal
                src={project.image}
                alt={`Screenshot of ${project.title}`}
              />
              {project.ready && (
                <div data-reveal>
                  <p className="detail__text">{project.description}</p>
                  <ul className="detail__skills">
                    {project.skills.map((k) => (
                      <li key={k}>{k}</li>
                    ))}
                  </ul>
                  <a
                    className="detail__link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    See it live ↗
                  </a>
                </div>
              )}
            </div>
            <nav className="detail__nav">
              <button onClick={() => go(-1)}>
                ← {PROJECTS[wrap(open - 1)].title}
              </button>
              <button onClick={() => go(1)}>
                {PROJECTS[wrap(open + 1)].title} →
              </button>
            </nav>
          </article>
        )}
      </div>
    </section>
  );
}
