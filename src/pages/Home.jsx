import { useOutletContext } from "react-router-dom";
import Hero from "../components/Hero";
import Work from "../components/Work";
import Certificates from "../components/Certificates";
import Teaching from "../components/Teaching";
import ServiceList from "../components/ServiceList";
import { roles } from "../data/roles";

function HomeServices() {
  return (
    <section id="services" className="section wrap">
      <div className="section-head">
        <h2>Services</h2>
        <p>What I can build for you, and where prices start.</p>
      </div>
      <ServiceList />
    </section>
  );
}

const sections = {
  work: Work,
  certificates: Certificates,
  teaching: Teaching,
  services: HomeServices,
};

export default function Home() {
  const { role, chooseRole } = useOutletContext();
  const { order } = roles.find((r) => r.id === role);

  return (
    <>
      <title>Eroh Maro, backend and full-stack developer</title>
      <Hero role={role} onChoose={chooseRole} />
      {order.map((id) => {
        const Section = sections[id];
        return <Section key={id} />;
      })}
    </>
  );
}
