import { NavLink } from "react-router";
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
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>
      </div>
    </main>
  );
};

export default Hero;
