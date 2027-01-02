import { useCallback, useRef, useState } from "react";
import ElasticPanels from "../ElasticPanels/ElasticPanels";
import ProjectViewer from "./ProjectViewer";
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
    ready: true,
    skills: ["React", "Node.js", "PostgreSQL"],
    description: "Real estate business",
    link: "https://example.com",
  },
  {
    id: "analytics",
    title: "Bolt Redesign",
    image: bolt,
    ready: true,
    skills: ["React", "CSS", "TypeScript"],
    description: "Website redesign implementation",
    link: "https://example.com",
  },
  {
    id: "chat",
    title: "Fyrre Magazine",
    image: fyrre,
    ready: true,
    skills: ["React", "TypeScript"],
    description:
      "Art magazine showcasing different areas and news about the phenomenon",
    link: "https://example.com",
  },
  {
    id: "rezervari",
    title: "Velvety",
    image: velvety,
    ready: true,
    skills: ["Vue", "Node", "Stripe", "Docker"],
    description: "Website for a cosmetics brand.",
    link: "https://example.com",
  },
];

const IMAGES = PROJECTS.map((p) => p.image);

const PANELS = PROJECTS.map((p) => ({
  id: p.id,
  label: `View project: ${p.title}`,
  content: (
    <>
      <img src={p.image} alt="" />
      <div className="work-panel panel__open" aria-hidden="true">
        <h3>{p.title}</h3>
        <span>View project</span>
      </div>
    </>
  ),
}));

export default function Showcase() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(null);
  const panels = useRef(null);

  // Back on the page, the project seen last is the one left open
  const onClosed = useCallback((last) => {
    setOpen(null);
    setActive(last);
    requestAnimationFrame(() => {
      const hits = panels.current?.querySelectorAll(".panel__hit");
      hits?.[last].focus({ preventScroll: true });
    });
  }, []);

  return (
    <section className="showcase-section" id="showcase">
      <ShowcaseWall images={IMAGES} />
      <div ref={panels}>
        <ElasticPanels
          className="work-panels"
          items={PANELS}
          active={active}
          onActive={setActive}
          onSelect={setOpen}
        />
      </div>
      {open !== null && (
        <ProjectViewer projects={PROJECTS} start={open} onClosed={onClosed} />
      )}
    </section>
  );
}
