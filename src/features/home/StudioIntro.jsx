import { T } from "../../context/LanguageContext.jsx";
import RouteLink from "../../components/AppLink.jsx";
import Reveal from "../../components/Reveal.jsx";
import { HomeSection, HomeStats } from "./HomeContent.jsx";

const principles = [
  ["Think with purpose", "We ask the right questions before choosing a technology or drawing a screen."],
  ["Make it feel effortless", "Clear interfaces and thoughtful details turn complex ideas into useful experiences."],
  ["Build for the next chapter", "Dependable engineering gives your product room to improve, adapt and grow."],
];

export default function StudioIntro() {
  return <HomeSection sectionKey="why">
    <section id="sec-why" className="sx-studio-intro sx-section">
      <Reveal><div className="sx-container reveal">
        <p className="sx-section-label"><span>01 /</span><T>A different kind of partner</T></p>
        <div className="sx-intro-layout">
          <div>
            <h2><T>Less handoff.</T><br /><span><T>More momentum.</T></span></h2>
            <p className="sx-studio-description"><T>Great products happen when strategy, design and engineering move together. We bring them into one conversation, from the first question to the next release.</T></p>
            <RouteLink href="/who-we-are" className="sx-text-link"><T>Meet the studio</T><span aria-hidden="true">↗</span></RouteLink>
          </div>
          <div className="sx-principles">
            {principles.map(([title, copy], index) => <article className="sx-principle" key={title}>
              <span className="sx-row-number">0{index + 1}</span>
              <div><h3><T>{title}</T></h3><p><T>{copy}</T></p></div>
            </article>)}
          </div>
        </div>
        <HomeStats />
      </div></Reveal>
    </section>
  </HomeSection>;
}
