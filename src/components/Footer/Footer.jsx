import "./Footer.css";
import avatarImg from "../../assets/meavatar.jpeg";
import TransitionLink from "../PageTransition/TransitionLink";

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

        <TransitionLink to="/contact" label="Contact">
          <button>Get in touch</button>
        </TransitionLink>
      </div>
      <div></div>
    </footer>
  );
};

export default Footer;
