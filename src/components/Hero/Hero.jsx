import { useEffect, useRef } from "react";
import SiteHeader from "../SiteHeader/SiteHeader";
import TransitionLink from "../PageTransition/TransitionLink";
import { gsap, prefersStill } from "../../utils/motion";
import "./Hero.css";

const COPIES = [0, 1, 2, 3];

const Hero = () => {
  const hero = useRef(null);
  const track = useRef(null);

  // The headline drifts by itself, then follows the speed and direction
  // of the scroll.
  useEffect(() => {
    if (prefersStill()) return;
    let x = 0;
    let boost = 0;
    let direction = 1;
    let lastScroll = window.scrollY;

    const step = (_time, delta) => {
      const ms = Math.min(delta, 33);
      const velocity = (window.scrollY - lastScroll) / ms;
      lastScroll = window.scrollY;
      if (Math.abs(velocity) > 0.05) direction = Math.sign(velocity);
      boost += (gsap.utils.clamp(-4, 4, velocity) - boost) * 0.08;

      const copyWidth = track.current.scrollWidth / COPIES.length;
      x = gsap.utils.wrap(
        -copyWidth,
        0,
        x - (direction * 0.09 + boost * 0.5) * ms,
      );
      track.current.style.transform = `translateX(${x}px)`;
    };

    const visible = new IntersectionObserver((entries) => {
      gsap.ticker.remove(step);
      lastScroll = window.scrollY;
      if (entries.at(-1).isIntersecting) gsap.ticker.add(step);
    });
    visible.observe(hero.current);

    return () => {
      visible.disconnect();
      gsap.ticker.remove(step);
    };
  }, []);

  return (
    <main className="hero" ref={hero}>
      <SiteHeader onHome />

      <div className="hero__bottom">
        <h1 className="hero__marquee">
          <span className="visually-hidden">
            Sebastian Onofrei, senior full-stack engineer
          </span>
          <span className="hero__track" ref={track} aria-hidden="true">
            {COPIES.map((n) => (
              <span key={n}>Sebastian Onofrei — Full-stack engineer —</span>
            ))}
          </span>
        </h1>
        <div className="hero__row">
          <p>
            Senior full-stack engineer, available for contract work, remote or
            hybrid.
          </p>
          <TransitionLink className="pill" to="/contact" label="Contact">
            Get in touch
          </TransitionLink>
        </div>
      </div>
    </main>
  );
};

export default Hero;
