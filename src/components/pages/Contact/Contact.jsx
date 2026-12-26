import ContactForm from "../../ContactForm/ContactForm";
import "./Contact.css";
import heroImg from "../../../assets/myphoto.jpeg";
import { NavLink } from "react-router";

const Contact = () => {
  return (
    <section className="contact">
      <nav>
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
          <NavLink to="/contact">Contact</NavLink>
        </ul>
      </nav>
      <div className="flex align-center">
        <div className="flex flex-col align-center gap gap-16">
          <img src={heroImg} alt="my avatar" />
          <h4>Contact details</h4>
          <ul>
            <li>
              <a href="mailto:sebastian.onofrei.business@gmail.com">
                sebastian.onofrei.business@gmail.com
              </a>
            </li>
            <li></li>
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
