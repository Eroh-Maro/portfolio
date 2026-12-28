import { Link, useParams } from "react-router-dom";
import certifications from "../data/certifications";
import NotFound from "./NotFound";
import "./Detail.css";

export default function CertificationDetail() {
  const { slug } = useParams();
  const index = certifications.findIndex((c) => c.slug === slug);
  if (index < 0) return <NotFound what="certificate" />;

  const cert = certifications[index];
  const next = certifications[(index + 1) % certifications.length];

  return (
    <article className="detail wrap">
      <title>{`${cert.title}, ${cert.issuer} | Eroh Maro`}</title>
      <Link to="/#certificates" className="back">All certificates</Link>

      <div className="cert-page">
        <div className="cert-page-text">
          <h1>{cert.title}</h1>
          <p className="detail-tagline">{cert.issuer}</p>
          <p>{cert.description}</p>

          <h2>What I achieved</h2>
          <ul className="points">
            {cert.highlights.map((h) => <li key={h}>{h}</li>)}
          </ul>

          <dl className="facts">
            {cert.role && <div><dt>My role</dt><dd>{cert.role}</dd></div>}
            <div><dt>Finished</dt><dd>{cert.date}, after {cert.duration}</dd></div>
            <div><dt>What I learned</dt><dd>{cert.skills.join(", ")}</dd></div>
            {cert.credentialId && <div><dt>Credential ID</dt><dd>{cert.credentialId}</dd></div>}
          </dl>

          {cert.project && (
            <div className="actions"><Link className="btn" to={cert.project.to}>{cert.project.label}</Link></div>
          )}
        </div>

        <div className="cert-page-images">
          <a href={cert.image} target="_blank" rel="noreferrer" aria-label="Open the certificate full size">
            <img src={cert.image} width={cert.size[0]} height={cert.size[1]} alt={`${cert.issuer} certificate of completion for Eroh Oghenemaro Divine`} />
          </a>
          {cert.photos.map((p) => (
            <figure key={p.src}>
              <img src={p.src} width={p.w} height={p.h} alt={p.alt} loading="lazy" />
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <p className="next">Next certificate: <Link to={`/certifications/${next.slug}`}>{next.title}, {next.issuer}</Link></p>
    </article>
  );
}
