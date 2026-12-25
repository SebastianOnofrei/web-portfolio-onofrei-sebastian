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
      "Jest",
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
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "JIRA",
      "Trello",
      "Agile",
      "T-shape development",
    ],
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

export default function Skills() {
  return (
    <section className="sk-container" id="skills">
      <div className="sk">
        <h2>Skills</h2>
        {groups.map((g) => (
          <div className="sk-row" key={g.title} style={{ "--c": g.color }}>
            <h3>{g.title}</h3>
            <ul>
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
