import { useEffect } from "react";
import { gsap, ScrollTrigger } from "../lib/motion.js";

const targets = [
  ".service-section-heading", ".service-capabilities > article", ".service-process > li",
  ".service-grid > .service-card", ".intro-grid > div", ".cards > .card",
  ".blog-grid > .post-card", ".form-card", ".card-team", ".card-offices",
  ".card-methods", ".project-section-heading", ".process-wrap .step",
].join(",");

export default function PageMotion({ slug }) {
  useEffect(() => {
    if (slug === "admin") return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const seen = new WeakSet();
      const context = gsap.context(() => {});
      let frame, refreshTimer;
      const refresh = () => {
        clearTimeout(refreshTimer);
        refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 160);
      };
      const register = () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => context.add(() => {
          const nodes = [...document.querySelectorAll(targets)].filter(node =>
            !seen.has(node) && !node.closest(".reveal") && node.getClientRects().length);
          nodes.forEach((node, index) => {
            seen.add(node);
            gsap.fromTo(node, { y: 24, opacity: 0 }, {
              y: 0, opacity: 1, duration: .7, delay: (index % 3) * .06,
              ease: "power2.out", clearProps: "transform,opacity,visibility",
              scrollTrigger: { trigger: node, start: "top 94%", once: true },
            });
          });
          if (nodes.length) refresh();
        }));
      };
      const observer = new MutationObserver(register);
      observer.observe(document.getElementById("root"), { childList: true, subtree: true });
      document.addEventListener("load", refresh, true);
      document.fonts?.ready.then(() => { if (!context.isReverted) refresh(); });
      register();
      return () => {
        observer.disconnect();
        document.removeEventListener("load", refresh, true);
        cancelAnimationFrame(frame);
        clearTimeout(refreshTimer);
        context.revert();
      };
    });
    return () => media.revert();
  }, [slug]);
  return null;
}
