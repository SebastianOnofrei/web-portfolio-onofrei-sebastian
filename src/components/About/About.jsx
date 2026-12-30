import "./About.css";
import { aboutMe } from "../../data/aboutMe";

const About = () => {
  return (
    <section className="about" id="about">
      <h3>About</h3>

      <div className="flex flex-col gap gap-24">
        {aboutMe.map((text, index) => (
          <p key={index + "abtParagraph"}>{text}</p>
        ))}
      </div>
    </section>
  );
};

export default About;
