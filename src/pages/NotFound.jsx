import { Link } from "react-router-dom";

export default function NotFound({ what = "page" }) {
  return (
    <section className="section wrap">
      <title>Not found | Eroh Maro</title>
      <h1>There’s no {what} here</h1>
      <p>The address may be old or mistyped.</p>
      <div className="actions">
        <Link className="btn" to="/projects">See my work</Link>
        <Link className="btn btn-line" to="/">Go to the home page</Link>
      </div>
    </section>
  );
}
