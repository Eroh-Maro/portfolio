import { Link } from "react-router-dom";
import photo from "../assets/profile.webp";
import { site } from "../data/site";
import "./About.css";

// Newest first.
const path = [
  {
    when: "December 2026",
    what: "Open-source contributor",
    where: "Taskdesk",
    text: "Got a webhook bug fix reviewed and merged.",
    link: { href: "https://github.com/dreamshiftdev/dreamshift/pull/4944", label: "See the pull request" },
  },
  {
    when: "Aug to Oct 2026",
    what: "Web developer, SIWES placement",
    where: "Hamplus Hub",
    text: "Did my own industrial training here. Built a full-stack student records app with photo uploads to Cloudinary.",
  },
  {
    when: "June 2026",
    what: "Backend team lead",
    where: "TechCrush bootcamp",
    text: "Led the backend of Apex Legal, the winning capstone, and finished the 15 weeks with 90/100.",
    link: { to: "/certifications/techcrush-backend", label: "See the certificate" },
  },
  {
    when: "June 2026",
    what: "Team captain, Tech Titans",
    where: "Presloaded Academy",
    text: "Six months of web development. We won the hackathon with Connect Abraka, and the Humans vs AI debate.",
    link: { to: "/certifications/presloaded-academy", label: "See the certificate" },
  },
  {
    when: "Sep to Dec 2025",
    what: "Front-end scholarship",
    where: "Hamplus Hub with NACOS DELSU",
    text: "One of 5 students picked from my department.",
    link: { to: "/certifications/hamplus-frontend", label: "See the certificate" },
  },
  {
    when: "2025 to 2026",
    what: "Front-end tutor",
    where: "Latitude Tech Academy",
    text: "Trained 60+ industrial training students from Southern Delta University in HTML, CSS and JavaScript, and built the quiz app they were tested with.",
    link: { to: "/projects/siwes-quiz", label: "See the quiz app" },
  },
];

const skills = [
  ["Backend", "Node.js, Express, REST APIs, JWT authentication, role-based access, file uploads, scheduled jobs, automated email"],
  ["Data", "MongoDB, PostgreSQL"],
  ["Frontend", "JavaScript, TypeScript, React, HTML, CSS, Figma"],
  ["Tools", "Git, GitHub, Vercel, Render, Hostinger, Cloudinary"],
];

export default function About() {
  return (
    <div className="about">
      <title>About | Eroh Maro</title>
      <section className="wrap about-intro">
        <div>
          <h1>I build software, and I teach people to build it too.</h1>
          <p>
            I’m Eroh Oghenemaro Divine, but most people call me Maro. I’m a backend-focused
            developer and a Computer Science student at Delta State University, Abraka.
          </p>
          <p>
            Teaching is the work I’m proudest of. At Latitude Tech Academy I trained 60+
            university students in HTML, CSS and JavaScript. When I needed a fair way to test
            them, I built a quiz app that shuffles the questions and marks itself.
          </p>
          <p>
            I also like leading a team. I led the backend of Apex Legal, a case management app
            that won our TechCrush bootcamp, and captained the team that won the Presloaded
            Academy hackathon. For a client, I built the backend of a matchmaking platform that
            is live today.
          </p>
          <p>
            Next, I want to work in fintech, on systems people trust with their money.
          </p>
          <div className="actions">
            <Link className="btn" to="/contact">Send me a message</Link>
            {site.cvUrl && <a className="btn btn-line" href={site.cvUrl} download>Download CV</a>}
          </div>
        </div>
        <img src={photo} width="750" height="620" alt="Maro standing outside a university building in a black jacket" />
      </section>

      <section className="section wrap">
        <div className="section-head"><h2>The path so far</h2></div>
        <ol className="path">
          {path.map((p) => (
            <li key={p.what}>
              <span className="path-when">{p.when}</span>
              <div>
                <h3>{p.what}</h3>
                <p className="path-where">{p.where}</p>
              </div>
              <div>
                <p>{p.text}</p>
                {p.link?.to && <p><Link to={p.link.to}>{p.link.label}</Link></p>}
                {p.link?.href && <p><a href={p.link.href} target="_blank" rel="noreferrer">{p.link.label}</a></p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section wrap about-two">
        <div>
          <h2>Education</h2>
          <h3>Computer Science</h3>
          <p>
            Delta State University, Abraka
            <br />
            CGPA 4.19 out of 5.0
            <br />
            Graduating in 2028
          </p>
        </div>
        <div>
          <h2>What I work with</h2>
          <dl className="skills">
            {skills.map(([name, list]) => (
              <div key={name}><dt>{name}</dt><dd>{list}</dd></div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
