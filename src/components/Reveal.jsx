import { cloneElement, useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/motion.js";
export default function Reveal({ children }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (!ref.current) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(ref.current, { y: 32, opacity: 0 }, {
        y: 0, opacity: 1, duration: .8, ease: "power2.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: ref.current, start: "top 94%", once: true },
      });
    });
    return () => media.revert();
  }, []);
  return cloneElement(children, {
    ref,
    className: `${children.props.className || ""} vis`,
  });
}
