import { useEffect, useRef, useState } from "react";
import {
  gsap,
  introSeen,
  markIntroSeen,
  prefersStill,
} from "../../utils/motion";
import "./Intro.css";

// Counts to 100, then lifts like a curtain. Plays once per browser session.
const Intro = () => {
  const [playing, setPlaying] = useState(
    () => !introSeen() && !prefersStill() && !window.location.hash,
  );
  const root = useRef(null);
  const number = useRef(null);

  useEffect(() => {
    if (!playing) return;
    const page = document.documentElement;
    page.style.overflow = "hidden";

    // Kept in a variable: the ref is already empty when the cleanup runs.
    const numberEl = number.current;
    const count = { value: 0 };
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          onComplete: () => {
            markIntroSeen();
            setPlaying(false);
          },
        })
        .to(".intro__bar", { scaleX: 1, duration: 1.4, ease: "power3.inOut" })
        .to(
          count,
          {
            value: 100,
            duration: 1.4,
            ease: "power3.inOut",
            onUpdate: () => {
              numberEl.textContent = Math.round(count.value);
            },
          },
          "<",
        )
        .to(root.current, {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.9,
          ease: "expo.inOut",
        })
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
      <div className="intro__bar" />
      <span className="intro__number" ref={number}>
        0
      </span>
      <span className="intro__name">Sebastian Onofrei</span>
    </div>
  );
};

export default Intro;
