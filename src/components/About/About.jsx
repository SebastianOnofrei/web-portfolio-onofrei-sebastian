import { useEffect, useRef } from "react";
import "./About.css";
import { aboutMe } from "../../data/aboutMe";
import { gsap, prefersStill } from "../../utils/motion";

const About = () => {
  const text = useRef(null);

  // Each paragraph goes from faint to solid, word by word, with the scroll.
  useEffect(() => {
    if (prefersStill()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray("p", text.current).forEach((paragraph) => {
        gsap.fromTo(
          paragraph.children,
          { opacity: 0.18 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: {
              trigger: paragraph,
              start: "top 85%",
              end: "bottom 55%",
              scrub: 0.4,
            },
          },
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="about" id="about">
      <h3>About</h3>

      <div className="flex flex-col gap gap-24" ref={text}>
        {aboutMe.map((paragraph, index) => (
          <p key={index + "abtParagraph"}>
            {paragraph.split(" ").map((word, i) => (
              <span key={i}>{word} </span>
            ))}
          </p>
        ))}
      </div>
    </section>
  );
};

export default About;
