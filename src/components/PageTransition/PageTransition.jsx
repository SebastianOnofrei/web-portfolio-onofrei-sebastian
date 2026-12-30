import { useCallback, useEffect, useRef } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  gsap,
  markIntroSeen,
  prefersStill,
  ScrollTrigger,
} from "../../utils/motion";
import { TransitionContext } from "./transitionContext";
import "./PageTransition.css";

const SHUTTERS = [0, 1, 2, 3, 4];

const PageTransition = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const root = useRef(null);
  const labelRef = useRef(null);
  // null | "closing" | "covered" | "still" | "opening"
  const phase = useRef(null);

  const go = useCallback(
    (to, label) => {
      if (phase.current) return;
      markIntroSeen();

      if (prefersStill()) {
        phase.current = "still";
        navigate(to);
        return;
      }

      phase.current = "closing";
      labelRef.current.textContent = label;
      const shutters = root.current.querySelectorAll(".shutter");

      gsap
        .timeline({
          onComplete: () => {
            phase.current = "covered";
            navigate(to);
          },
        })
        .set(root.current, { visibility: "visible" })
        .set(shutters, { transformOrigin: "50% 100%" })
        .fromTo(
          shutters,
          { scaleY: 0 },
          { scaleY: 1, duration: 0.6, ease: "expo.inOut", stagger: 0.05 },
        )
        .fromTo(
          labelRef.current,
          { yPercent: 120 },
          { yPercent: 0, duration: 0.5, ease: "expo.out" },
          "-=0.25",
        );
    },
    [navigate],
  );

  // Runs once the new page is in the DOM, while the shutters still hide it.
  useEffect(() => {
    if (phase.current !== "covered" && phase.current !== "still") return;

    ScrollTrigger.refresh();
    const target =
      location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });

    if (phase.current === "still") {
      phase.current = null;
      return;
    }

    phase.current = "opening";
    const shutters = root.current.querySelectorAll(".shutter");
    gsap
      .timeline({
        onComplete: () => {
          phase.current = null;
        },
      })
      .to(labelRef.current, {
        yPercent: -120,
        duration: 0.4,
        ease: "power3.in",
        delay: 0.1,
      })
      .set(shutters, { transformOrigin: "50% 0%" })
      .to(
        shutters,
        { scaleY: 0, duration: 0.6, ease: "expo.inOut", stagger: 0.05 },
        "-=0.1",
      )
      .set(root.current, { visibility: "hidden" });
  }, [location]);

  return (
    <TransitionContext.Provider value={go}>
      <Outlet />
      <div className="page-transition" ref={root} aria-hidden="true">
        <div className="page-transition__shutters">
          {SHUTTERS.map((n) => (
            <div className="shutter" key={n} />
          ))}
        </div>
        <div className="page-transition__mask">
          <span className="page-transition__label" ref={labelRef} />
        </div>
      </div>
    </TransitionContext.Provider>
  );
};

export default PageTransition;
