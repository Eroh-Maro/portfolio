import { Link } from "react-router-dom";
import portrait from "../assets/maro.webp";
import { roles } from "../data/roles";
import { site } from "../data/site";
import "./Hero.css";

export default function Hero({ role, onChoose }) {
  const current = roles.find((r) => r.id === role);

  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>I’m Maro. I build backends that know who’s asking.</h1>

          <fieldset className="passes">
            <legend>So, who’s asking?</legend>
            <div className="passes-row">
              {roles.map((r) => (
                <label key={r.id} className="pass">
                  <input
                    type="radio"
                    name="role"
                    value={r.id}
                    checked={r.id === role}
                    onChange={() => onChoose(r.id)}
                  />
                  <span className="pass-body">
                    <span className="pass-label">{r.label}</span>
                    <span className="pass-hint">{r.hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="hero-answer" aria-live="polite">
            <p>{current.answer}</p>
            <div className="actions">
              <Link className="btn" to={current.primary.to}>{current.primary.label}</Link>
              <Link className="btn btn-line" to={current.secondary.to}>{current.secondary.label}</Link>
              {current.showCv && site.cvUrl && (
                <a className="btn btn-line" href={site.cvUrl} download>Download CV</a>
              )}
            </div>
          </div>
        </div>

        <div className="hero-portrait">
          <img src={portrait} width="624" height="1052" alt="Maro in a black suit jacket and white embroidered shirt" fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}
