import "./Footer.css";
import avatarImg from "../../assets/meavatar.jpeg";
import TransitionLink from "../PageTransition/TransitionLink";

const Footer = () => {
  return (
    <footer className="footer">
      <h2>
        Have something in mind?{" "}
        <span className="footer__together">
          <img src={avatarImg} alt="" />
          Let's build it together.
        </span>
      </h2>
      <TransitionLink className="pill" to="/contact" label="Contact">
        Get in touch
      </TransitionLink>
    </footer>
  );
};

export default Footer;
