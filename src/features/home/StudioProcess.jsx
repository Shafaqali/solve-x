import { T } from "../../context/LanguageContext.jsx";
import RouteLink from "../../components/AppLink.jsx";
import Reveal from "../../components/Reveal.jsx";

const steps = [
  ["Find the right problem.", "Discovery & direction", "Align on your users, your goals and what success looks like."],
  ["Make the idea tangible.", "Design & prototyping", "Explore the experience and test the important decisions early."],
  ["Build. Learn. Move forward.", "Engineering & evolution", "Ship thoughtfully, listen to real feedback and keep improving."],
];

export default function StudioProcess() {
  return <section className="sx-process sx-section" id="our-approach">
    <Reveal><div className="sx-container reveal">
      <div className="sx-process-intro">
        <p className="sx-section-label"><span>05 /</span><T>How we get there</T></p>
        <h2><T>Clear steps.</T><br /><span><T>Shared progress.</T></span></h2>
        <RouteLink href="/contact#form-section" className="sx-text-link"><T>Start a conversation</T><span aria-hidden="true">↗</span></RouteLink>
      </div>
      <div className="sx-process-steps">
        {steps.map(([title, label, copy], index) => <article className="sx-process-row" key={title}>
          <span className="sx-process-number">0{index + 1}</span>
          <div><p className="sx-process-label"><T>{label}</T></p><h3><T>{title}</T></h3><p><T>{copy}</T></p></div>
        </article>)}
      </div>
    </div></Reveal>
  </section>;
}
