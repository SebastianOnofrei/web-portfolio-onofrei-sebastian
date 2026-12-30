import { Link } from "react-router-dom";
import { usePageTransition } from "./transitionContext";

// A router link that closes the shutters before the page changes.
// `label` is the name shown while the screen is covered.
const TransitionLink = ({ to, label, children, ...props }) => {
  const go = usePageTransition();

  const handleClick = (event) => {
    // Leave "open in new tab" and similar clicks to the browser.
    const isPlainClick =
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey;
    if (!isPlainClick) return;
    event.preventDefault();
    go(to, label);
  };

  return (
    <Link to={to} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
};

export default TransitionLink;
