import { useEffect, useLayoutEffect, useRef } from "react";
import RouteLink from "../../components/AppLink.jsx";
import { T } from "../../context/LanguageContext.jsx";
import { assetUrl } from "../../lib/paths.js";
import { gsap } from "../../lib/motion.js";
import "./home-hero.css";

function Arrow({ diagonal = false }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" style={diagonal ? { transform: "rotate(-45deg)" } : undefined}><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default function HomeHero() {
  const root = useRef(null);
  const canvas = useRef(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity,visibility" } })
        .from(".sx-eyebrow", { y: 16, autoAlpha: 0, duration: .65 }, .1)
        .from(".sx-title-line", { y: 48, autoAlpha: 0, duration: 1, stagger: .12 }, .2)
        .from(".sx-intro", { y: 24, autoAlpha: 0, duration: .8 }, .45)
        .from(".sx-actions", { y: 16, autoAlpha: 0, duration: .75 }, .6)
        .from(".sx-hero-footer", { autoAlpha: 0, duration: 1 }, .7);
      gsap.to(".sx-hero-background", {
        yPercent: 12, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: .8 },
      });
    }, root);
    return () => media.revert();
  }, []);

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    let stopped = false, dispose, version = 0;
    const sync = () => {
      const current = ++version;
      dispose?.();
      dispose = undefined;
      if (query.matches) return;
      import("./hero-scene.js").then(({ createHeroScene }) => {
        if (!stopped && current === version && canvas.current && root.current)
          dispose = createHeroScene(canvas.current, root.current);
      }).catch(() => { /* The background image remains available without WebGL. */ });
    };
    sync();
    query.addEventListener("change", sync);
    return () => { stopped = true; version++; query.removeEventListener("change", sync); dispose?.(); };
  }, []);

  return (
    <section ref={root} className="solvex-hero" id="home" aria-labelledby="home-heading">
      <div className="sx-hero-background" aria-hidden="true">
        <picture>
          <source media="(max-width: 600px)" srcSet={assetUrl("assets/solvex-hero-flow-mobile.webp")} />
          <img src={assetUrl("assets/solvex-hero-flow.webp")} width="1672" height="941" alt="" fetchPriority="high" decoding="async" />
        </picture>
      </div>
      <div ref={canvas} className="sx-hero-canvas" aria-hidden="true" />
      <div className="solvex-hero-inner">
        <div className="sx-content">
          <p className="sx-eyebrow"><span aria-hidden="true" /><T>Independent thinking. Connected expertise.</T></p>
          <h1 id="home-heading"><span className="sx-title-line"><T>Make the next</T></span>{" "}<span className="sx-title-line sx-title-accent"><T>thing matter.</T></span></h1>
          <p className="sx-intro"><T>From a first idea to a product people love. Strategy, design and engineering, working as one.</T></p>
          <div className="sx-actions">
            <RouteLink href="/contact#form-section" className="sx-primary"><T>Tell us your idea</T><Arrow /></RouteLink>
            <RouteLink href="/projects" className="sx-secondary"><T>View selected work</T><Arrow diagonal /></RouteLink>
          </div>
        </div>
        <div className="sx-hero-footer">
          <p><T>Good thinking. Great execution.</T></p>
          <RouteLink href="#sec-why"><span><T>Meet your next team</T></span><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4v15m-6-6 6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></RouteLink>
        </div>
      </div>
    </section>
  );
}
