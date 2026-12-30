import { useEffect, useRef, useState } from "react";
import { gsap, prefersStill, ScrollTrigger } from "../../utils/motion";
import "./Experience.css";

// Oldest first. The page shows them newest first.
const jobs = [
  {
    company: "Siemens",
    role: "Software Development Intern",
    period: "Jul 2021 – Oct 2021",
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

const newestFirst = [...jobs].reverse();
const VISIBLE_POINTS = 3;

const JobCard = ({ job }) => {
  const [open, setOpen] = useState(false);
  const points = open ? job.points : job.points.slice(0, VISIBLE_POINTS);

  return (
    <article className="xp-card" style={{ "--c": job.color }}>
      <header>
        <h3>{job.company}</h3>
        <div className="xp-meta">
          <p>{job.role}</p>
          <p>{job.period}</p>
          {job.client && <p>Client: {job.client}</p>}
        </div>
      </header>

      {job.highlight && <p className="xp-big">{job.highlight[0]}</p>}

      <ul className="xp-log">
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <button
        type="button"
        className="xp-more"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "Show less" : `Show all ${job.points.length} points`}
      </button>

      <ul className="xp-stack">
        {job.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </article>
  );
};

export default function Experience() {
  const list = useRef(null);

  useEffect(() => {
    const items = [...list.current.children];

    // A card that fits sticks near the top. A taller one sticks only once its
    // last line is on screen, so nothing is covered before it can be read.
    const place = () => {
      items.forEach((item, i) => {
        const pinned = 20 + i * 14;
        const fromBottom = window.innerHeight - item.offsetHeight - 20;
        item.style.top = `${Math.min(pinned, fromBottom)}px`;
        item.firstElementChild.style.transformOrigin =
          fromBottom < pinned ? "50% 100%" : "50% 0%";
      });
    };
    place();

    let refreshTimer;
    const sizes = new ResizeObserver(() => {
      place();
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    items.forEach((item) => sizes.observe(item));
    window.addEventListener("resize", place);

    const ctx = gsap.context(() => {
      if (prefersStill()) return;
      const tilt = window.innerWidth < 700 ? 0.8 : 2;
      items.slice(0, -1).forEach((item, i) => {
        gsap.to(item.firstElementChild, {
          scale: 0.93,
          rotation: i % 2 ? tilt : -tilt,
          ease: "none",
          scrollTrigger: {
            trigger: items[i + 1],
            start: "top 85%",
            end: "top 10%",
            scrub: true,
          },
        });
      });
    });

    return () => {
      ctx.revert();
      sizes.disconnect();
      clearTimeout(refreshTimer);
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <section className="xp-container" id="work">
      <div className="xp">
        <h2>Experience</h2>
        <ol className="xp-list" ref={list}>
          {newestFirst.map((job) => (
            <li key={job.company}>
              <JobCard job={job} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
