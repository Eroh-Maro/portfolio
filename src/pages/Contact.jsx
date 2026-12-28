import { useState } from "react";
import { Link } from "react-router-dom";
import { send } from "../api";
import { site } from "../data/site";
import "./Forms.css";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await send("contact", Object.fromEntries(new FormData(form)));
      form.reset();
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("failed");
    }
  };

  return (
    <section className="section wrap form-page">
      <title>Contact | Eroh Maro</title>
      <div className="form-side">
        <h1>Contact</h1>
        <p>A role, a project, a question about learning to code. All fine.</p>
        <dl className="ways">
          <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
          <div><dt>WhatsApp</dt><dd><a href={site.whatsapp} target="_blank" rel="noreferrer">{site.phone}</a></dd></div>
          <div><dt>LinkedIn</dt><dd><a href={site.linkedin} target="_blank" rel="noreferrer">oghenemaro-eroh</a></dd></div>
          <div><dt>GitHub</dt><dd><a href={site.github} target="_blank" rel="noreferrer">Eroh-Maro</a></dd></div>
          <div><dt>Based in</dt><dd>Delta State, Nigeria (UTC+1)</dd></div>
        </dl>
        <p>Want a price for a project? <Link to="/hire">Get an estimate</Link> instead.</p>
      </div>

      <form className="form" onSubmit={submit}>
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="email">Your email</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="7" required />
        </div>
        <button className="btn" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <div role="status">
          {status === "sent" && <p className="note note-ok">Message sent. I’ll reply to your email.</p>}
          {status === "failed" && (
            <p className="note note-bad">
              Your message didn’t send. Try again, or email me at{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
