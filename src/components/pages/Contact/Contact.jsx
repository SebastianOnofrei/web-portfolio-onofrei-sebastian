import ContactForm from "../../ContactForm/ContactForm";
import SiteHeader from "../../SiteHeader/SiteHeader";
import "./Contact.css";
import heroImg from "../../../assets/myphoto.jpeg";

const Contact = () => {
  return (
    <section className="contact">
      <SiteHeader />
      <div className="contact__body">
        <div className="contact__container">
          <ContactForm />
        </div>
        <div className="contact__links">
          <img src={heroImg} alt="Sebastian Onofrei at his desk" />
          <div>
            <h4>Contact details</h4>
            <ul>
              <li>
                <a href="mailto:sebastian.onofrei.business@gmail.com">
                  sebastian.onofrei.business@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+40741474563">+40741474563</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Social</h4>
            <ul>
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
        </div>
      </div>
    </section>
  );
};

export default Contact;
