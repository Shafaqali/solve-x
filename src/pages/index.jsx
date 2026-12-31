import SiteHeader from "../components/SiteHeader.jsx";
import StudioFooter from "../components/StudioFooter.jsx";
import RouteLink from "../components/AppLink.jsx";
import Reveal from "../components/Reveal.jsx";
import { T } from "../context/LanguageContext.jsx";
import { useSiteData, visibleItems } from "../context/SiteDataContext.jsx";
import HomeHero from "../features/home/HomeHero.jsx";
import StudioIntro from "../features/home/StudioIntro.jsx";
import HomeServices from "../features/home/HomeServices.jsx";
import FocusAreas from "../features/home/FocusAreas.jsx";
import StudioProcess from "../features/home/StudioProcess.jsx";
import { HomeSection, HomeClients, HomeProjects, HomeInsights, HomeMap, HomeTestimonials } from "../features/home/HomeContent.jsx";

export default function Page() {
  const { site } = useSiteData();
  const clients = visibleItems(site.clients);
  const locations = visibleItems(site.mapLocations);
  return <>
    <SiteHeader />
    <main className="sx-home">
      <HomeSection sectionKey="hero"><HomeHero /></HomeSection>
      <StudioIntro />
      <HomeServices />
      <HomeProjects />
      <FocusAreas />
      <StudioProcess />
      <HomeSection sectionKey="insights">
        <section id="sec-insights" className="sx-journal sx-section">
          <Reveal><div className="sx-container reveal">
            <p className="sx-section-label"><span>06 /</span><T>Notes from the studio</T></p>
            <div className="sx-section-heading"><h2><T>A little perspective.</T><br /><span><T>A lot of possibility.</T></span></h2><RouteLink href="/blog" className="sx-text-link"><T>Read the journal</T><span aria-hidden="true">&#8599;</span></RouteLink></div>
            <HomeInsights />
          </div></Reveal>
        </section>
      </HomeSection>
      {clients.length > 0 && <HomeSection sectionKey="clients">
        <section className="sx-client-band sx-section" id="sec-clients"><div className="sx-container"><p className="sx-section-label"><T>In good company</T></p><HomeClients /></div></section>
      </HomeSection>}
      {locations.length > 0 && <HomeMap />}
      <HomeTestimonials />
    </main>
    <StudioFooter showForm />
  </>;
}
