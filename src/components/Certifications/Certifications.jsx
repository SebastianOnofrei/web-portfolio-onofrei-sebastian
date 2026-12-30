import { useState } from "react";
import ElasticPanels from "../ElasticPanels/ElasticPanels";
import "./Certifications.css";

const certifications = [
  {
    title: "Graph Developer - Associate",
    issuer: "Apollo GraphQL",
    short: "Apollo GraphQL",
    date: "Oct 2025",
    color: "#584c9c",
    value: "Validates the GraphQL skills behind the APIs I build.",
    url: "https://www.apollographql.com/tutorials/certifications/c35dab75-420f-48c2-9612-d893fa6dc0cc",
  },
  {
    title: "AI Fluency: Framework and Foundations",
    issuer: "Anthropic, Claude Academy",
    short: "Anthropic",
    date: "Dec 2026",
    color: "#a1452a",
    value: "A structured approach to using AI effectively and responsibly.",
    url: "https://academy.claude.com/verify/2917862a453a2a4223b728c3da90aedc",
  },
  {
    title: "Travel and Transportation Industry Jumpstart",
    issuer: "IBM",
    short: "IBM",
    date: "Oct 2025",
    color: "#2163a8",
    value: "Industry knowledge to support my work in travel.",
    url: "https://www.credly.com/badges/0a76fbd3-bce0-42d9-a180-e5d5d31659cc/public_url",
  },
];

const items = certifications.map((c) => ({
  id: c.url,
  label: `${c.title}, ${c.issuer}`,
  color: c.color,
  content: (
    <>
      <div className="cert panel__open">
        <div className="cert__about">
          <p>{c.value}</p>
          <p>
            {c.issuer}, {c.date}
          </p>
        </div>
        <div>
          <h3>{c.title}</h3>
          <a href={c.url} target="_blank" rel="noopener noreferrer">
            Verify certificate ↗
          </a>
        </div>
      </div>
      <span className="cert__short panel__closed" aria-hidden="true">
        {c.short}
      </span>
    </>
  ),
}));

const Certifications = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="certifications" id="certifications">
      <h2>Certifications</h2>
      <ElasticPanels items={items} active={active} onActive={setActive} />
    </section>
  );
};

export default Certifications;
