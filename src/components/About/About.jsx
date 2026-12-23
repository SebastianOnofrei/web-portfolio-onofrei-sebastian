import "./About.css";
import { aboutMe } from "../../data/aboutMe";

const About = () => {
  return (
    <section className="about">
      <h3>About</h3>

      <div className="flex flex-col gap gap-24">
        <p>{aboutMe.about1}</p>
        <p>{aboutMe.about2}</p>
        <p>{aboutMe.about3}</p>
      </div>
    </section>
  );
};

export default About;
