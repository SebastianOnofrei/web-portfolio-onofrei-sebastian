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
      "Worked across frontend and backend of a news aggregator, from collecting the articles to presenting them to users.",
      "Built the application with Python, C++ and the Qt framework, gaining experience with both scripting and desktop development.",
      "Developed Qt screens that let users browse and filter the collected news in a clear desktop interface.",
      "Wrote Python scrapers to collect articles from several news sources and feed them into the application.",
      "Designed MySQL tables to store the collected articles so the application could retrieve them reliably.",
      "Used Git to collaborate on a shared codebase and keep changes organised throughout the internship.",
      "Fixed bugs and refactored code in response to review feedback, improving readability and maintainability.",
      "Learned web scraping through hands-on work on a real project, rather than only through theory.",
      "Built a practical foundation in C++, Python and the way data travels from its source to the screen.",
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
      "Delivered frontend and backend work for Concordia’s educational platform, from the user interface to the server logic.",
      "Used AWS for Concordia, working with Lambda, API Gateway, S3, IAM, Route 53, CloudFront and CloudWatch.",
      "Developed the frontend of a ticketing platform for Europa-Park, turning requirements into usable interfaces.",
      "Worked on a vanilla JavaScript application supported by a PHP backend with Twig templates.",
      "Proposed migrating that vanilla JavaScript application to React and later started adopting it in the project.",
      "Used Docker to spin up the whole application locally, including the backend, the database and RabbitMQ.",
      "Integrated REST APIs to connect user-facing features with backend services and keep data flowing between them.",
      "Held internal presentations on a range of frontend topics, sharing practical knowledge with colleagues.",
      "Worked with Agile and other methodologies as part of cross-disciplinary, multicultural teams.",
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
      "Completed extensive frontend training that deepened my knowledge of both React and Angular in a practical way.",
      "Helped teach students frontend and backend development, explaining core concepts through practical examples.",
      "Turned my theoretical software engineering knowledge into solid, practical skills through hands-on work.",
      "Built practice applications covering frontend and backend with React, Angular and Node.js.",
      "Practised reactive programming patterns with RxJS to manage asynchronous data in Angular applications.",
      "Explored GraphQL APIs with Node.js and MongoDB to connect user interfaces to stored data.",
      "Practised unit testing with Jest to make code easier and safer to change over time.",
      "Styled responsive interfaces with TailwindCSS, paying attention to consistency and reuse across screens.",
      "Briefly joined the Yahoo Ads project for about one week, getting a first look at its context.",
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
      "Developed frontend and backend features for Lufthansa, turning airline business requirements into software with MERN and GraphQL.",
      "Led the migration from CRA to Vite, improving build time by 5×, reducing bundle size and boosting developer productivity.",
      "Worked with the Azure suite, including Azure Kubernetes, and used Docker to containerise the application environment.",
      "Applied hexagonal architecture to services, keeping business logic cleanly separated from external systems.",
      "Built real-time functionality with WebSockets, MQTT and Kafka to move data between services and users.",
      "Contributed to technical discussions with the team and architect, suggesting frontend and backend improvements.",
      "Guided the team in adopting Atomic Design, creating a more consistent and reusable approach to building interfaces.",
      "Mentored 5 colleagues on frontend and backend topics and presented frontend development to Transylvania University students.",
      "Completed an intensive training program with multiple certifications, focusing on AI foundations and AWS Cloud.",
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
