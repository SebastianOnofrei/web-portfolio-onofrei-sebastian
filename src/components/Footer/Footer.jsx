import "./Footer.css";
import avatarImg from "../../assets/meavatar.jpeg";
import { NavLink } from "react-router";

const Footer = () => {
  return (
    <footer>
      <div className="flex flex-row justify-between align-center">
        <div>
          <h2>Have something in mind?</h2>
          <div className="flex flex-row align-center gap gap-16">
            <img src={avatarImg} alt="my avatar" />
            <h2>Let's build it together.</h2>
          </div>
        </div>

        <NavLink to="/contact">
          <button>Get in touch</button>
        </NavLink>
      </div>
      <div></div>
    </footer>
  );
};

export default Footer;
