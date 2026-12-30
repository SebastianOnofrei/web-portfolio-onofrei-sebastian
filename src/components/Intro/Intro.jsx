import { useLayoutEffect, useRef, useState } from "react";
import {
  gsap,
  introSeen,
  markIntroSeen,
  prefersStill,
} from "../../utils/motion";
import SplitLetters from "../SplitLetters/SplitLetters";
import "./Intro.css";

const BLINDS = [0, 1, 2, 3, 4];

// The name rises letter by letter, then five blinds lift from the centre.
// Plays once per browser session.
const Intro = () => {
  const [playing, setPlaying] = useState(
    () => !introSeen() && !prefersStill() && !window.location.hash,
  );
  const root = useRef(null);

  useLayoutEffect(() => {
    if (!playing) return;
    const page = document.documentElement;
    page.style.overflow = "hidden";

    const letters = root.current.querySelectorAll(".letter");
    const blinds = root.current.querySelectorAll(".intro__blind");
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          onComplete: () => {
            markIntroSeen();
            setPlaying(false);
          },
        })
        .from(letters, {
          yPercent: 115,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.03,
        })
        .to(
          letters,
          {
            yPercent: -115,
            duration: 0.5,
            ease: "power3.in",
            stagger: 0.015,
          },
          "+=0.35",
        )
        .to(
          blinds,
          {
            scaleY: 0,
            duration: 0.8,
            ease: "expo.inOut",
            stagger: { each: 0.07, from: "center" },
          },
          "-=0.15",
        )
        .from(
          ".hero .site-header",
          { yPercent: -120, duration: 0.9, ease: "expo.out" },
          "-=0.4",
        )
        .from(
          ".hero__bottom",
          { yPercent: 100, duration: 1.1, ease: "expo.out" },
          "<",
        );
    });

    return () => {
      ctx.revert();
      page.style.overflow = "";
    };
  }, [playing]);

  if (!playing) return null;

  return (
    <div className="intro" ref={root} aria-hidden="true">
      {BLINDS.map((n) => (
        <div className="intro__blind" key={n} />
      ))}
      <div className="intro__name">
        <SplitLetters text="Sebastian Onofrei" />
      </div>
    </div>
  );
};

export default Intro;
