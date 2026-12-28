import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { send } from "../api";
import { site } from "../data/site";
import {
  CONSULTATION, FEATURES, MIN_CONSULTATION, MIN_PROJECT, PAGES,
  PROJECT_TYPES, TIMELINES, estimate, naira,
} from "../data/pricing";
import "./Forms.css";

const labelOf = (list, id) => list.find((x) => x.id === id)?.label;

function Select({ id, label, value, onChange, options }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} required>
        <option value="">Choose one</option>
        {options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
      </select>
    </div>
  );
}

export default function Hire() {
  const [params] = useSearchParams();
  const asked = params.get("type");
  const [type, setType] = useState(PROJECT_TYPES.some((t) => t.id === asked) ? asked : "");
  const [pages, setPages] = useState("");
  const [features, setFeatures] = useState([]);
  const [timeline, setTimeline] = useState("");
  const [duration, setDuration] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const consultation = type === "consultation";
  const price = estimate({ type, pages, features, timeline, duration });
  const range = `${naira(price.low)} to ${naira(price.high)}`;

  const toggleFeature = (id) =>
    setFeatures((list) => (list.includes(id) ? list.filter((f) => f !== id) : [...list, id]));

  const submit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      await send("hire", {
        name: form.get("name"),
        email: form.get("email"),
        description: form.get("description"),
        referral: form.get("referral"),
        project_type: labelOf(PROJECT_TYPES, type),
        consult_duration: (consultation && labelOf(CONSULTATION, duration)) || "N/A",
        pages: (!consultation && labelOf(PAGES, pages)) || "N/A",
        timeline: (!consultation && labelOf(TIMELINES, timeline)) || "N/A",
        features: (!consultation && features.map((f) => labelOf(FEATURES, f)).join(", ")) || "None",
        exact_price: naira(price.exact),
        price_range: range,
      });
      setStatus("sent");
      scrollTo(0, 0);
    } catch (err) {
      console.error(err);
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <section className="section wrap sent">
        <title>Request sent | Eroh Maro</title>
        <h1>Request sent</h1>
        <p>I’ll read it and reply to your email. If it’s urgent, message me on <a href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>.</p>
        <Link className="btn" to="/projects">See my work</Link>
      </section>
    );
  }

  return (
    <section className="section wrap form-page form-page-hire">
      <title>Get an estimate | Eroh Maro</title>
      <header className="form-intro">
        <h1>Get an estimate</h1>
        <p>Choose what you need and the range updates as you go. Nothing is sent until you press the button at the end.</p>
      </header>

      <form className="form" onSubmit={submit}>
        <Select
          id="type" label="What do you need?" value={type} options={PROJECT_TYPES}
          onChange={setType}
        />

        {consultation ? (
          <Select id="duration" label="For how long?" value={duration} onChange={setDuration} options={CONSULTATION} />
        ) : (
          <>
            <Select id="pages" label="How many pages?" value={pages} onChange={setPages} options={PAGES} />
            <fieldset className="field">
              <legend>What should it have?</legend>
              <div className="checks">
                {FEATURES.map((f) => (
                  <label key={f.id}>
                    <input type="checkbox" checked={features.includes(f.id)} onChange={() => toggleFeature(f.id)} />
                    {f.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <Select id="timeline" label="When do you need it?" value={timeline} onChange={setTimeline} options={TIMELINES} />
          </>
        )}

        <div className="field">
          <label htmlFor="description">Tell me about the project</label>
          <textarea id="description" name="description" rows="5" required />
        </div>
        <div className="field-pair">
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="email">Your email</label>
            <input id="email" name="email" type="email" autoComplete="email" required />
          </div>
        </div>
        <div className="field">
          <label htmlFor="referral">How did you hear about me?</label>
          <select id="referral" name="referral">
            <option>Google</option>
            <option>LinkedIn</option>
            <option>Twitter / X</option>
            <option>Referral</option>
            <option>WhatsApp</option>
            <option>Other</option>
          </select>
        </div>

        <button className="btn" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send request"}
        </button>
        <div role="status">
          {status === "failed" && (
            <p className="note note-bad">
              Your request didn’t send. Your answers are still here, so try again, or email me at{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          )}
        </div>
      </form>

      <aside className="estimate" aria-live="polite">
        <h2>Your estimate</h2>
        {price.exact > 0 ? (
          <p className="estimate-range">{range}</p>
        ) : (
          <p>{consultation ? "Choose how long you need me for to see a range." : "Choose what you need to see a range."}</p>
        )}
        <p>
          {consultation
            ? `Consultation starts at ${naira(MIN_CONSULTATION)} a month.`
            : `Projects start at ${naira(MIN_PROJECT)}.`}{" "}
          We agree the final price before I start.
        </p>
      </aside>
    </section>
  );
}
