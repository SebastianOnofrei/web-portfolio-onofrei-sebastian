import TransitionLink from "../PageTransition/TransitionLink";
import "./Hero.css";

const Hero = () => {
  return (
    <main className="hero">
      <div className="hero-content">
        <div>
          <span>@SebastianOnofrei</span>
        </div>
        <ul>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#work">Work</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <TransitionLink to="/contact" label="Contact">
              Contact
            </TransitionLink>
          </li>
        </ul>
      </div>
    </main>
  );
};

export default Hero;
