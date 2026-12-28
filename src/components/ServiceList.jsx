import { Link } from "react-router-dom";
import services from "../data/services";
import "./ServiceList.css";

export default function ServiceList({ level = "h3" }) {
  const Heading = level;
  return (
    <ul className="services">
      {services.map((s) => (
        <li key={s.id}>
          <Heading>{s.title}</Heading>
          <p>{s.text}</p>
          <div className="service-price">
            <strong>{s.price}</strong>
            <Link to={`/hire?type=${s.type}`} aria-label={`Get an estimate for ${s.title}`}>Get an estimate</Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
