import ContactForm from "../../ContactForm/ContactForm";
import "./Contact.css";
import heroImg from "../../../assets/myphoto.jpeg";
import TransitionLink from "../../PageTransition/TransitionLink";

const Contact = () => {
  return (
    <section className="contact">
      <nav>
        <div>
          <TransitionLink to="/" label="Home">
            @SebastianOnofrei
          </TransitionLink>
        </div>
        <ul>
          <li>
            <TransitionLink to="/#about" label="About">
              About
            </TransitionLink>
          </li>
          <li>
            <TransitionLink to="/#work" label="Work">
              Work
            </TransitionLink>
          </li>
          <li>
            <TransitionLink to="/#skills" label="Skills">
              Skills
            </TransitionLink>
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
