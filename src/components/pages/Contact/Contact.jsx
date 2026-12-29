import ContactForm from "../../ContactForm/ContactForm";
import "./Contact.css";
import heroImg from "../../../assets/myphoto.jpeg";
import { NavLink } from "react-router-dom";

const Contact = () => {
  return (
    <section className="contact">
      <nav>
        <div>
          <NavLink to="/">@SebastianOnofrei</NavLink>
        </div>
        <ul>
          <li>
            <NavLink to="/#about">About</NavLink>
          </li>
          <li>
            <NavLink to="/#work">Work</NavLink>
          </li>
          <li>
            <NavLink to="/#skills">Skills</NavLink>
          </li>
        </ul>
      </nav>
      <div className="flex align-center">
        <div className="contact__links">
          <img src={heroImg} alt="my avatar" />
          <h4>Contact details</h4>
          <ul className="contact__details">
            <li>
              <a href="mailto:sebastian.onofrei.business@gmail.com">
                sebastian.onofrei.business@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+40741474563">+40741474563</a>
            </li>
          </ul>
          <h4>Social</h4>
          <ul className="contact__socials">
            <li>
              <a
                href="https://www.linkedin.com/in/sebastian-onofrei-309267163/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
        <div className="contact__container">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;
