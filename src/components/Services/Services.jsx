import { services } from "../../data/aboutMe";
import "./Services.css";

const Services = () => {
  return (
    <section className="services" id="services">
      <h3>Things I can help your team with</h3>

      <div className="flex flex-col gap gap-24">
        {services.map((text) => (
          <p>{text}</p>
        ))}
      </div>
    </section>
  );
};

export default Services;
