import { Logo } from "./SiteHeader.jsx";
import RouteLink from "./AppLink.jsx";
import ContactLinks from "./ContactLinks.jsx";
import { FooterContactForm } from "../features/contact/ContactForms.jsx";
import { OfficeList } from "../features/contact/ContactDetails.jsx";
import { useSiteData } from "../context/SiteDataContext.jsx";
import { T, NoTranslate } from "../context/LanguageContext.jsx";
import { useLocation } from "react-router-dom";

const columns = [
  ["Explore", [["Services", "/services"], ["Our work", "/projects"], ["Journal", "/blog"], ["Open source", "/opensource"]]],
  ["Studio", [["Who we are", "/who-we-are"], ["Our people", "/leadership"], ["Careers", "/careers"], ["Contact", "/contact"]]],
];

export default function StudioFooter({ showForm = false }) {
  const { site } = useSiteData();
  const { pathname } = useLocation();
  const contactHref = pathname === "/contact" ? "#form-section" : "/contact#form-section";
  return <footer className={`sx-studio-footer${showForm ? " sx-studio-footer--form" : ""}`} id={showForm ? "contact" : undefined}>
    <div className="sx-container">
      {showForm ? <div className="ft-top sx-footer-top">
        <div className="ft-info">
          <p className="sx-section-label"><T>Good things start with a conversation</T></p>
          <h2><T>Your next chapter.</T><br /><span><T>Let's write it.</T></span></h2>
          <ContactLinks />
          <address className="ft-addr"><T>Mumbai & Thane, Maharashtra, India</T></address>
        </div>
        <FooterContactForm />
      </div> : <div className="sx-footer-cta">
        <div><p className="sx-section-label"><T>Have something in mind?</T></p>
          <h2 id="contactFooterCtaTitle"><T>{site.contactPage.footerCtaTitle || "Let's make something meaningful."}</T></h2>
          <p id="contactFooterCtaSubtitle"><T>{site.contactPage.footerCtaSubtitle || "Bring your next idea. We will bring the team to move it forward."}</T></p>
        </div>
        <RouteLink href={contactHref} id="contactFooterCtaButton" className="sx-footer-cta-link"><T>{site.contactPage.footerCtaButton || "Start a conversation"}</T><span aria-hidden="true">↗</span></RouteLink>
      </div>}

      <div className="sx-footer-navigation">
        <div className="sx-footer-brand"><Logo /><p><T>Independent thinking.</T><br /><T>Connected expertise.</T></p>{!showForm && <ContactLinks />}</div>
        {columns.map(([label, links]) => <nav key={label} aria-label={`${label} footer links`}><h3><T>{label}</T></h3>{links.map(([name, href]) => <RouteLink key={href} href={href}><T>{name}</T></RouteLink>)}</nav>)}
        <div className="sx-footer-location"><h3><T>Find us</T></h3><div id="footerOfficesList"><OfficeList footer><address><T>Mumbai & Thane</T><br /><T>Maharashtra, India</T></address></OfficeList></div></div>
      </div>
      <div className="sx-footer-wordmark" aria-hidden="true"><NoTranslate>Solve<span>X</span><i>.</i></NoTranslate></div>
      <div className="sx-footer-bottom"><span>© {new Date().getFullYear()} <NoTranslate>SolveX</NoTranslate></span><span><T>Thoughtfully designed. Purposefully built.</T></span><RouteLink href="/contact#form-section"><T>Privacy enquiries</T></RouteLink></div>
    </div>
  </footer>;
}
