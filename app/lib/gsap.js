import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

export const FADE_UP = { opacity: 0, y: 24, duration: 0.65, ease: "power3.out" };

export function scrollTriggerSection(el) {
  return { trigger: el, start: "top 78%", once: true };
}
