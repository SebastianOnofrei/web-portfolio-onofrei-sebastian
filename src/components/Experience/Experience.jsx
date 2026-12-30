import { useState } from "react";
import "./Experience.css";

// Oldest first. "months" sets the width of each segment.
const jobs = [
  {
    company: "Siemens",
    role: "Software Development Intern",
    period: "Jul 2021 – Oct 2021",
    months: 4,
    color: "#0f9f96",
    highlight: ["C++ and Python on a news aggregator"],
    points: [
      `Built a news aggregator end to end, from collecting articles to presenting them to users.`,
      `Automated article collection with Python scrapers, replacing manual checks across several sources.`,
      `Built Qt desktop screens that let users browse and filter news in one place.`,
      `Designed MySQL tables that stored articles for reliable retrieval.`,
      `Connected data collection, storage and interface into one working product using Python and C++.`,
      `Fixed bugs that affected how the application worked.`,
      `Refactored code after review feedback, improving readability and maintainability.`,
      `Removed duplicated and unused code, keeping the project easier to work on.`,
      `Collaborated on a shared codebase using Git, Trello and Figma.`,
    ],
    stack: [
      "Python",
      "C++",
      "QT6",
      "MySQL",
      "Git",
      "Github",
      "Trello",
      "Figma",
    ],
  },
  {
    company: "Endava",
    role: "Software Engineer",
    client: "Europa-Park and Concordia (NGO)",
    period: "Dec 2021 – Jan 2024",
    months: 26,
    color: "#e0603a",
    highlight: ["2 product domains: e-commerce and edtech"],
    points: [
      `Built the frontend of Europa-Park's ticketing platform, turning business requirements into usable customer interfaces.`,
      `Built an educational platform for the NGO Concordia, supporting children from difficult backgrounds with personalised learning.`,
      `Delivered digital catalogues that brought each child's grades, teacher remarks and learning plan together in one place.`,
      `Built on AWS serverless services for Concordia, including Lambda, API Gateway, S3 and CloudFront.`,
      `Proposed modernising a vanilla JavaScript application with React and began its adoption.`,
      `Integrated REST APIs, keeping data flowing reliably between user-facing features and backend services.`,
      `Ran the full application locally with Docker, including backend, database and RabbitMQ, so changes could be tested before release.`,
      `Resolved serious production bugs and removed duplicated code, making the product safer to change.`,
      `Owned features from idea to production and presented the work directly to clients.`,
      `Onboarded new developers and shared frontend knowledge through internal technical talks.`,
    ],
    stack: [
      "HTML5",
      "CSS3",
      "SASS",
      "React",
      "Angular",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Python",
      "PHP",
      "Twig",
      "Docker",
      "RabbitMQ",
      "AWS IAM",
      "AWS S3",
      "AWS CloudFront",
      "AWS CloudWatch",
      "AWS Lambda",
      "AWS API Gateway",
      "AWS Route 53",
      "Figma",
      "Zeppelin",
      "Localise",
    ],
  },
  {
    company: "Nagarro",
    role: "Senior Software Engineer",
    period: "Jan 2024 – Oct 2024",
    months: 10,
    color: "#7a6ad8",
    points: [
      `Helped build a new internal vacation planner, giving employees one place to plan their time off.`,
      `Taught 30 university students frontend and backend development over 3 months, with every student learning by building.`,
      `Built full-stack applications with React, Angular and Node.js, from data model to interface.`,
      `Designed GraphQL APIs on Node.js, giving each screen exactly the data it needs.`,
      `Modelled MongoDB data around real usage, keeping queries simple and features easy to extend.`,
      `Kept Angular interfaces responsive by managing complex asynchronous data with RxJS.`,
      `Made code safer to change by covering key logic with Jest unit tests.`,
      `Created consistent, responsive interfaces with TailwindCSS and reusable components.`,
      `Reduced duplicated code by turning repeated logic into shared solutions.`,
    ],
    stack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Angular",
      "Vue",
      "Next.Js",
      "Node.js",
      "GraphQL",
      "MongoDB",
      "Jest",
      "TailwindCSS",
    ],
  },
  {
    company: "IBM",
    role: "Fullstack Engineer",
    client: "Lufthansa",
    period: "Nov 2024 – Oct 2026",
    months: 24,
    color: "#2f7de1",
    highlight: ["5× better build time after moving from CRA to Vite"],
    points: [
      `Cut build time by over 80%, from almost 4 minutes to 45 seconds or less, by leading the move from CRA to Vite.`,
      `Introduced Atomic Design and Storybook to Lufthansa Ground Operations apps and built a shared component library.`,
      `Introduced unit testing for frontend components, catching regressions before they reached users.`,
      `Improved data loading by moving from REST to GraphQL, so each screen requests only the data it needs.`,
      `Integrated a global travel distribution system, connecting modern applications to complex airline industry data.`,
      `Built dashboards, complex forms and large data tables that support airline operations.`,
      `Delivered login, roles and permissions, giving users access to the right data and actions.`,
      `Built real-time features with Kafka, MQTT and WebSockets.`,
      `Mentored 10 colleagues, onboarded new developers and presented work directly to the client.`,
      ,
    ],
    stack: [
      "HTML5",
      "React",
      "TypeScript",
      "Node.js",
      "REST APIs",
      "GraphQL",
      "SOAP web services",
      "MongoDB",
      "Kafka",
      "WebSockets",
      "MQTT",
      "Storybook",
      "Jest",
      "Azure",
      "Kubernetes",
      "Docker",
      "Hexagonal Architecture",
    ],
  },
];

export default function Experience() {
  const [active, setActive] = useState(jobs.length - 1);
  const job = jobs[active];

  return (
    <section className="xp-container" id="work">
      <div className="xp" style={{ "--c": job.color }}>
        <h2>Experience</h2>

        <div className="xp-bar">
          {jobs.map((j, i) => (
            <button
              key={j.company}
              aria-label={`${j.company}, ${j.period}`}
              aria-pressed={i === active}
              style={{ flex: j.months, background: j.color }}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
        <div className="xp-names">
          <span className="xp-mark">Start · Jul 2021</span>
          {jobs.map((j, i) => (
            <button
              key={j.company}
              aria-pressed={i === active}
              style={{ "--c": j.color }}
              onClick={() => setActive(i)}
            >
              {j.company}
            </button>
          ))}
          <span className="xp-mark">
            Today ·{" "}
            {new Date().toLocaleDateString("en-GB", {
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>

        <div className="xp-card" aria-live="polite">
          <h3>
            {job.role} @{job.company}
          </h3>
          <p>
            {job.client ? `Client: ${job.client} · ` : ""}
            {job.period}
          </p>
          {job.highlight && (
            <p className="xp-big">
              <strong>{job.highlight[0]}</strong>{" "}
              <span>{job.highlight[1]}</span>
            </p>
          )}
          {job.points.length > 0 && (
            <ul className="xp-log" key={job.company}>
              {job.points.map((p, i) => (
                <li key={p} style={{ "--i": i }}>
                  {p}
                </li>
              ))}
            </ul>
          )}
          <ul className="xp-stack">
            {job.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
