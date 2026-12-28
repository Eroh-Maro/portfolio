import { Link, useParams } from "react-router-dom";
import projects from "../data/projects";
import AccessList from "../components/AccessList";
import NotFound from "./NotFound";
import "./Detail.css";

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) return <NotFound what="project" />;

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="detail wrap">
      <title>{`${project.title} | Eroh Maro`}</title>
      <Link to="/projects" className="back">All work</Link>

      <header className="detail-head">
        <div>
          <h1>{project.title}</h1>
          <p className="detail-tagline">{project.tagline}</p>
        </div>
        <div>
          <p>{project.summary}</p>
          <div className="actions">
            <a className="btn" href={project.liveUrl} target="_blank" rel="noreferrer">Open the live site</a>
            {project.code.map((c) => (
              <a key={c.url} className="btn btn-line" href={c.url} target="_blank" rel="noreferrer">{c.label}</a>
            ))}
          </div>
        </div>
      </header>

      <div className="detail-access"><AccessList items={project.access} /></div>
      <img className="detail-shot" src={project.image} width="1372" height="860" alt={`${project.title} home screen`} />

      <div className="detail-body">
        <section>
          <h2>What I did</h2>
          <ul className="points">
            {project.work.map((w) => <li key={w}>{w}</li>)}
          </ul>
        </section>
        <dl className="facts">
          <div><dt>My role</dt><dd>{project.role}</dd></div>
          <div><dt>In short</dt><dd>{project.fact}</dd></div>
          <div><dt>Built with</dt><dd>{project.stack.join(", ")}</dd></div>
        </dl>
      </div>

      {project.gallery?.map((g) => (
        <img key={g.src} className="detail-shot" src={g.src} width="1372" height="860" alt={g.alt} loading="lazy" />
      ))}

      <p className="next">Next project: <Link to={`/projects/${next.slug}`}>{next.title}</Link></p>
    </article>
  );
}
