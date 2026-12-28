import { Link } from "react-router-dom";
import certifications from "../data/certifications";
import "./Certificates.css";

export default function Certificates() {
  return (
    <section id="certificates" className="section wrap">
      <div className="section-head">
        <h2>Certificates</h2>
        <p>Three programs, two of them on scholarship. Open one to see what I did there.</p>
      </div>
      <div className="certs">
        {certifications.map((c) => (
          <article key={c.slug} className="cert">
            <Link to={`/certifications/${c.slug}`} className="cert-paper" tabIndex={-1} aria-hidden="true">
              <img src={c.image} width={c.size[0]} height={c.size[1]} alt="" loading="lazy" />
            </Link>
            <h3><Link to={`/certifications/${c.slug}`}>{c.title}</Link></h3>
            <p className="cert-from">{c.issuer}, {c.date}</p>
            <p>{c.fact}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
