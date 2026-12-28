import { Link } from "react-router-dom";
import "./Teaching.css";

export default function Teaching() {
  return (
    <section id="teaching" className="section wrap teaching">
      <h2>I’ve trained 60+ students, and I’m prouder of that than of any project</h2>
      <div>
        <p>
          At Latitude Tech Academy I took university students on SIWES, Nigeria’s industrial
          training placement, through HTML, CSS, JavaScript, the DOM and the Fetch API.
        </p>
        <p>
          After class they sat a quiz I built for them. It shuffles the 30 questions for each
          student and marks itself. It has recorded 96 submissions.
        </p>
        <p><Link to="/projects/siwes-quiz">See how the quiz works</Link></p>
      </div>
    </section>
  );
}
