import { Link } from "react-router-dom";
import projects from "../data/projects";
import taskdeskPr from "../assets/taskdesk-pr.webp";
import AccessList from "./AccessList";
import "./Work.css";

function LeadProject({ project }) {
  const to = `/projects/${project.slug}`;
  return (
    <article className="lead-project">
      <Link to={to} className="shot" tabIndex={-1} aria-hidden="true">
        <img src={project.image} width="1372" height="860" alt="" loading="lazy" />
      </Link>
      <div>
        <h3><Link to={to}>{project.title}</Link></h3>
        <p className="lead-fact">{project.fact}</p>
        <p>{project.summary}</p>
        <AccessList items={project.access} />
      </div>
    </article>
  );
}

function SmallProject({ project }) {
  const to = `/projects/${project.slug}`;
  return (
    <article className="small-project">
      <Link to={to} className="shot" tabIndex={-1} aria-hidden="true">
        <img src={project.image} width="1372" height="860" alt="" loading="lazy" />
      </Link>
      <h3><Link to={to}>{project.title}</Link></h3>
      <p>{project.tagline}. {project.fact}.</p>
    </article>
  );
}

function OpenSource() {
  const url = "https://github.com/dreamshiftdev/dreamshift/pull/4944";
  return (
    <article className="open-source">
      <div>
        <h3>Open source: a fix merged into Taskdesk</h3>
        <p>
          Webhooks saved on Windows were refused because of a hidden character at the start of
          the file. My pull request removes it before the data is read, with a test to prove it.
        </p>
        <p><a href={url} target="_blank" rel="noreferrer">See the pull request</a></p>
      </div>
      <a href={url} className="shot" target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
        <img src={taskdeskPr} width="1582" height="586" alt="" loading="lazy" />
      </a>
    </article>
  );
}

// `page` is true on /projects, where the title is the page heading.
export default function Work({ page = false }) {
  const Title = page ? "h1" : "h2";
  const [first, second, ...rest] = projects;
  return (
    <section id="work" className="section wrap">
      <div className="section-head">
        <Title>Work</Title>
        <p>Most of these systems let different people see different things. That is the part I like building.</p>
      </div>
      <LeadProject project={first} />
      <LeadProject project={second} />
      <div className="small-projects">
        {rest.map((p) => <SmallProject key={p.slug} project={p} />)}
      </div>
      <OpenSource />
    </section>
  );
}
