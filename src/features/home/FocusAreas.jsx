import { useState } from "react";
import { T } from "../../context/LanguageContext.jsx";
import { useSiteData } from "../../context/SiteDataContext.jsx";
import RouteLink from "../../components/AppLink.jsx";
import Reveal from "../../components/Reveal.jsx";
import { assetUrl } from "../../lib/paths.js";
import { HomeSection } from "./HomeContent.jsx";

const areas = [
  { key: "website", title: "Website development", copy: "Clear, fast websites that make your next step easier.", href: "/web-mobile-development", image: "what-we-do-development.webp" },
  { key: "app", title: "App development", copy: "Mobile and web apps built around real customer journeys.", href: "/web-mobile-development", image: "what-we-do-development.webp" },
  { key: "ecommerce", title: "eCommerce websites", copy: "Better ways to discover, shop and grow.", href: "/ecommerce-development", image: "what-we-do-ecommerce.webp" },
  { key: "marketing", title: "Digital marketing", copy: "Useful campaigns that bring the right people closer.", href: "/contact#form-section", image: "what-we-do-development.webp" },
  { key: "graphic-design", title: "Graphic design", copy: "A visual language your brand can own.", href: "/ux-ui-design", image: "what-we-do-development.webp" },
  { key: "seo", title: "SEO", copy: "Search-friendly content and experiences built for people first.", href: "/contact#form-section", image: "what-we-do-development.webp" },
];

export default function FocusAreas() {
  const { site } = useSiteData();
  const visible = areas.filter(area => site.whatWeDoServices[area.key] !== false);
  const [activeKey, setActiveKey] = useState("website");
  const active = visible.find(area => area.key === activeKey) || visible[0];
  if (!active) return null;
  return <HomeSection sectionKey="whatwedo">
    <section className="sx-focus sx-section" id="sec-whatwedo">
      <Reveal><div className="sx-container reveal">
        <p className="sx-section-label"><span>04 /</span><T>Where we make a difference</T></p>
        <div className="sx-section-heading">
          <h2><T>New possibilities.</T><br /><span><T>Real-world applications.</T></span></h2>
          <p><T>Technology is the tool. What you make possible with it is what matters.</T></p>
        </div>
        <div className="sx-focus-layout">
          <div className="sx-focus-list">
            {visible.map((area, index) => <RouteLink key={area.key} href={area.href}
              data-service-key={area.key} className={`sx-focus-row${active.key === area.key ? " is-active" : ""}`}
              onMouseEnter={() => setActiveKey(area.key)} onFocus={() => setActiveKey(area.key)}>
              <span className="sx-row-number">0{index + 1}</span>
              <span><strong><T>{area.title}</T></strong><small><T>{area.copy}</T></small></span>
              <span className="sx-row-arrow" aria-hidden="true">↗</span>
            </RouteLink>)}
          </div>
          <div className="sx-focus-visual" aria-hidden="true">
            <img key={active.key} src={assetUrl(`assets/${active.image}`)} alt="" width="1200" height="900" loading="lazy" decoding="async" />
            <span className="sx-focus-caption"><T>{active.title}</T></span>
          </div>
        </div>
      </div></Reveal>
    </section>
  </HomeSection>;
}
