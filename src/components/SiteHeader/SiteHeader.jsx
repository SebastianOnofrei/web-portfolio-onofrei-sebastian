import TransitionLink from "../PageTransition/TransitionLink";
import "./SiteHeader.css";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "showcase", label: "Projects" },
];

// The same header on the home page and on /contact.
const SiteHeader = ({ onHome = false }) => (
  <header className="site-header">
    {onHome ? (
      <span className="site-header__name">Sebastian Onofrei</span>
    ) : (
      <TransitionLink className="site-header__name" to="/" label="Home">
        Sebastian Onofrei
      </TransitionLink>
    )}
    <nav aria-label="Main">
      <ul>
        {SECTIONS.map(({ id, label }) => (
          <li key={id}>
            {onHome ? (
              <a href={`#${id}`}>{label}</a>
            ) : (
              <TransitionLink to={`/#${id}`} label={label}>
                {label}
              </TransitionLink>
            )}
          </li>
        ))}
        <li>
          {onHome ? (
            <TransitionLink to="/contact" label="Contact">
              Contact
            </TransitionLink>
          ) : (
            <span aria-current="page">Contact</span>
          )}
        </li>
      </ul>
    </nav>
  </header>
);

export default SiteHeader;
