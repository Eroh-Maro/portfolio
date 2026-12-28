import { Link, useLocation } from "react-router-dom";
import { site } from "../data/site";
import "./Footer.css";

export default function Footer() {
  const { pathname } = useLocation();
  // These pages already end in a form, so the closing line would repeat it.
  const showInvite = pathname !== "/contact" && pathname !== "/hire";

  return (
    <footer className="footer">
      <div className="wrap">
        {showInvite && (
          <div className="footer-invite">
            <h2>Have a role, a project or a question?</h2>
            <Link className="btn btn-pass" to="/contact">Send me a message</Link>
          </div>
        )}
        <div className="footer-row">
          <p>
            {site.fullName}
            <br />
            Delta State, Nigeria
          </p>
          <ul>
            <li><a href={`mailto:${site.email}`}>Email</a></li>
            <li><a href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></li>
            <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
          </ul>
          <p>© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
