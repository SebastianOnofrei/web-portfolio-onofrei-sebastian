import "./SplitLetters.css";

// Text cut into letters so each can be animated (select `.letter`). Words never
// break across lines. Give the parent an aria-label: this copy is decorative.
const SplitLetters = ({ text }) => (
  <span className="letters" aria-hidden="true">
    {text.split(" ").map((word, w) => (
      <span className="letters__word" key={w}>
        {[...word].map((letter, i) => (
          <span className="letter" key={i}>
            {letter}
          </span>
        ))}
      </span>
    ))}
  </span>
);

export default SplitLetters;
