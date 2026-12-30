import { useEffect, useRef } from "react";
import { gsap, prefersStill } from "../../utils/motion";

const ABOVE = -101;
const BELOW = 101;

// With a mouse, a row fills from the edge the cursor crossed. On touch
// screens, the row in the middle of the screen is the active one.
const SkillsList = ({ groups }) => {
  const list = useRef(null);

  useEffect(() => {
    const rows = [...list.current.children];
    const duration = prefersStill() ? 0 : 0.6;
    const ease = "expo.out";

    const enter = (row, from) => {
      if (row.classList.contains("is-active")) return;
      row.classList.add("is-active");
      gsap.fromTo(
        row.querySelector(".sk-fill"),
        { yPercent: from, y: 0 },
        { yPercent: 0, duration, ease, overwrite: true },
      );
      if (!duration) return;
      gsap.fromTo(
        row.querySelectorAll("li"),
        { y: from > 0 ? 14 : -14 },
        { y: 0, duration, ease, stagger: 0.02, overwrite: true },
      );
    };
    const leave = (row, to) => {
      if (!row.classList.contains("is-active")) return;
      row.classList.remove("is-active");
      gsap.to(row.querySelector(".sk-fill"), {
        yPercent: to,
        duration,
        ease,
        overwrite: true,
      });
    };

    const media = gsap.matchMedia();

    media.add("(hover: hover) and (min-width: 768px)", () => {
      const edge = (event) => {
        const box = event.currentTarget.getBoundingClientRect();
        return event.clientY < box.top + box.height / 2 ? ABOVE : BELOW;
      };
      const onEnter = (event) => enter(event.currentTarget, edge(event));
      const onLeave = (event) => leave(event.currentTarget, edge(event));
      rows.forEach((row) => {
        row.addEventListener("pointerenter", onEnter);
        row.addEventListener("pointerleave", onLeave);
      });
      return () =>
        rows.forEach((row) => {
          row.removeEventListener("pointerenter", onEnter);
          row.removeEventListener("pointerleave", onLeave);
          row.classList.remove("is-active");
        });
    });

    media.add("(hover: none), (max-width: 767px)", () => {
      const middle = new IntersectionObserver(
        (entries) =>
          entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
            const rowMiddle =
              boundingClientRect.top + boundingClientRect.height / 2;
            const side = rowMiddle < window.innerHeight / 2 ? ABOVE : BELOW;
            if (isIntersecting) enter(target, side);
            else leave(target, side);
          }),
        { rootMargin: "-50% 0px -50% 0px" },
      );
      rows.forEach((row) => middle.observe(row));
      return () => {
        middle.disconnect();
        rows.forEach((row) => row.classList.remove("is-active"));
      };
    });

    return () => media.revert();
  }, []);

  return (
    <ul className="sk-list" ref={list}>
      {groups.map((g) => (
        <li className="sk-row" key={g.title} style={{ "--c": g.color }}>
          <div className="sk-fill" />
          <div className="sk-inner">
            <h3>{g.title}</h3>
            <ul>
              {g.items.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default SkillsList;
