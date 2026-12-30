import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Visitors who turn animations off in their system settings get a still page.
export const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const INTRO_KEY = "intro-seen";

export const introSeen = () => {
  try {
    return sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return true;
  }
};

export const markIntroSeen = () => {
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    // Storage is blocked: introSeen() already skips the intro in that case.
  }
};

export { gsap, ScrollTrigger };
