import SiteFooter from "../components/SiteFooter.jsx";
import RouteLink from "../components/AppLink.jsx";
import { T } from "../context/LanguageContext.jsx";
import { assetUrl } from "../lib/paths.js";
import SiteHeader from "../components/SiteHeader.jsx";
import offerings from "../data/offerings.js";

function OfferingCard({ offering, index }) {
  return (
    <RouteLink className="service-card" href={offering.href} aria-labelledby={`card-${offering.slug}`}>
      <span className="service-card-top"><span className="service-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span className="service-card-arrow" aria-hidden="true">↗</span></span>
      <h3 id={`card-${offering.slug}`}><T>{offering.name}</T></h3>
      <p><T>{offering.description}</T></p>
      <span className="service-card-points">{offering.points.map((point) => <span key={point}><T>{point}</T></span>)}</span>
      <span className="service-card-link"><T>Explore service</T> <span aria-hidden="true">→</span></span>
    </RouteLink>
  );
}

export default function Page() {
  return (
    <>
      <RouteLink className="service-skip" href="#main-content"><T>Skip to content</T></RouteLink>
      <SiteHeader />
      <main id="main-content">
        <section className="hero service-hero service-hero-photo service-hub-hero">
          <img className="service-hero-image" src={assetUrl("assets/service-software-development.webp")} width="1907" height="825" alt="" fetchPriority="high" decoding="async" style={{ "--cover-position": "76% center", "--cover-mobile-position": "78% center" }} />
          <div className="wrap">
            <nav className="service-breadcrumbs" aria-label="Breadcrumb"><RouteLink href="/"><T>Home</T></RouteLink><span aria-hidden="true">/</span><span aria-current="page"><T>Services</T></span></nav>
            <span className="service-eyebrow"><T>Strategy. Design. Growth.</T></span>
            <h1><T>Good ideas.</T><br /><span><T>Made easy to choose.</T></span></h1>
            <div className="service-hub-intro"><p><T>Websites, apps, campaigns and digital products that help your business move forward with clarity.</T></p><RouteLink className="btn btn-blue" href="/contact#form-section"><T>Find your starting point</T><span aria-hidden="true">↗</span></RouteLink></div>
          </div>
        </section>
        <nav className="service-section-nav" aria-label="Service categories"><div className="wrap"><RouteLink href="#digital"><T>Digital experiences</T></RouteLink><RouteLink href="#engineering"><T>Product engineering</T></RouteLink></div></nav>
        <section className="service-section" id="digital"><div className="wrap"><div className="service-section-heading"><span className="kicker"><T>What your audience sees</T></span><h2><T>Digital experiences</T></h2><p><T>Bring your brand, content and customer journey together in work that feels clear and considered.</T></p></div><div className="service-grid">{offerings.slice(0, 8).map((offering, index) => <OfferingCard key={offering.slug} offering={offering} index={index} />)}</div></div></section>
        <section className="service-section service-soft" id="engineering"><div className="wrap"><div className="service-section-heading"><span className="kicker"><T>What makes it work</T></span><h2><T>Product engineering</T></h2><p><T>Shape the strategy, systems and quality behind a product people can rely on.</T></p></div><div className="service-grid">{offerings.slice(8).map((offering, index) => <OfferingCard key={offering.slug} offering={offering} index={index + 8} />)}</div></div></section>
        <section className="service-cta"><div className="wrap"><div><span className="kicker"><T>Let&apos;s make it useful</T></span><h2><T>What would you like to make possible?</T></h2><p><T>Tell us what you&apos;re working towards and we&apos;ll help you find the right first step.</T></p></div><RouteLink className="btn btn-blue" href="/contact#form-section"><T>Start a conversation</T><span aria-hidden="true">↗</span></RouteLink></div></section>
      </main>
      <SiteFooter />
    </>
  );
}
