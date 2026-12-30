import { useEffect, useRef } from "react";
import { gsap, prefersStill } from "../../utils/motion";

const ROWS = [0, 1, 2, 3, 4, 5, 6];

// A tilted wall of screenshots. Rows drift on their own (CSS) and slide
// against each other as the page scrolls (GSAP).
const ShowcaseWall = ({ images }) => {
  const wall = useRef(null);

  useEffect(() => {
    if (prefersStill()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".wall__slide").forEach((slide, i) => {
        const side = i % 2 ? 1 : -1;
        gsap.fromTo(
          slide,
          { x: side * -140 },
          {
            x: side * 140,
            ease: "none",
            scrollTrigger: {
              trigger: wall.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );
      });
    }, wall);
    return () => ctx.revert();
  }, []);

  return (
    <div className="wall" ref={wall}>
      <div className="wall__plane" aria-hidden="true">
        {ROWS.map((row) => {
          const shifted = images.map(
            (_, i) => images[(i + row) % images.length],
          );
          const strip = [...shifted, ...shifted, ...shifted, ...shifted];
          return (
            <div className="wall__slide" key={row}>
              <div
                className={row % 2 ? "wall__row wall__row--back" : "wall__row"}
              >
                {strip.map((src, i) => (
                  <img key={i} src={src} alt="" />
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <h2>Showcase</h2>
    </div>
  );
};

export default ShowcaseWall;
