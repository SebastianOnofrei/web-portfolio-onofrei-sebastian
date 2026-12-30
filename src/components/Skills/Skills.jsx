import SkillsPit from "./SkillsPit";
import { prefersStill } from "../../utils/motion";
import "./Skills.css";

const groups = [
  {
    title: "Frontend",
    color: "#2f7de1",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Angular",
      "Vue",
      "TailwindCSS",
      "Storybook",
      "Vite",
    ],
  },
  {
    title: "Backend & APIs",
    color: "#0f9f96",
    items: [
      "Node.js",
      "Express.js",
      "NestJS",
      "Husky",
      "Python",
      "FastAPI",
      "Jest",
      "GraphQL",
      "REST APIs",
    ],
  },
  {
    title: "Data & Messaging",
    color: "#7a6ad8",
    items: [
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "Kafka",
      "RabbitMQ",
      "MQTT",
      "WebSockets",
    ],
  },
  {
    title: "Cloud & DevOps",
    color: "#e0603a",
    items: ["AWS", "Azure", "Docker", "Kubernetes", "CI/CD pipelines"],
  },
  {
    title: "Tools & Ways of Working",
    color: "#b7791f",
    items: ["Git", "GitHub", "GitLab", "JIRA", "Agile"],
  },
  // {
  //   title: "Communication Patterns",
  //   color: "#c2417a",
  //   items: [
  //     "Request–Response",
  //     "Sync & Async",
  //     "Push",
  //     "Short Polling",
  //     "Long Polling",
  //     "Server-Sent Events",
  //     "Publish/Subscribe",
  //     "Multiplexing",
  //     "Stateful & Stateless",
  //     "Sidecar",
  //   ],
  // },
  {
    title: "Currently Learning",
    color: "#555555",
    items: ["WebRTC", "Software Architecture Patterns (Rheinwerk)"],
  },
];

export const certifications = [
  {
    title: "Graph Developer - Associate",
    issuer: "Apollo GraphQL",
    date: "Oct 2025",
    value: "Validates the GraphQL skills behind the APIs I build.",
    url: "https://www.apollographql.com/tutorials/certifications/c35dab75-420f-48c2-9612-d893fa6dc0cc",
  },
  {
    title: "AI Fluency: Framework and Foundations",
    issuer: "Anthropic, Claude Academy",
    date: "Dec 2026",
    value: "A structured approach to using AI effectively and responsibly.",
    url: "https://academy.claude.com/verify/2917862a453a2a4223b728c3da90aedc",
  },
  {
    title: "Travel and Transportation Industry Jumpstart",
    issuer: "IBM",
    date: "Oct 2025",
    value: "Industry knowledge to support my work in travel.",
    url: "https://www.credly.com/badges/0a76fbd3-bce0-42d9-a180-e5d5d31659cc/public_url",
  },
];

export default function Skills() {
  return (
    <section className="sk-container" id="skills">
      <div className="certifications">
        <h2>Certifications</h2>
        <ul>
          {certifications.map((certification) => (
            <li key={certification.url}>
              <a
                href={certification.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <h3>{certification.title}</h3>

                <div className="flex gap gap-16">
                  <span>{certification.issuer}</span>
                  <span>{certification.date}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="sk">
        <h2>Skills</h2>
        {prefersStill() ? (
          groups.map((g) => (
            <div className="sk-row" key={g.title} style={{ "--c": g.color }}>
              <h3>{g.title}</h3>
              <ul>
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          <SkillsPit groups={groups} />
        )}
      </div>
    </section>
  );
}
