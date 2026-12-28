import ServiceList from "../components/ServiceList";
import "./Services.css";

const steps = [
  ["Estimate", "You pick a project type, pages and features. The form shows a price range as you go."],
  ["Agree", "I read your request and reply. We settle what is included, the price and the dates before I start."],
  ["Build", "I build it and show you progress along the way."],
  ["Launch", "I put it online and check it works outside my own machine."],
];

export default function Services() {
  return (
    <>
      <title>Services | Eroh Maro</title>
      <section className="section wrap">
        <div className="section-head">
          <h1>Services</h1>
          <p>I design, build and launch web projects for people and small businesses. Prices are in naira.</p>
        </div>
        <ServiceList level="h2" />
      </section>

      <section className="section wrap">
        <div className="section-head"><h2>How a project goes</h2></div>
        <ol className="steps">
          {steps.map(([title, text]) => (
            <li key={title}><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
      </section>
    </>
  );
}
