import StudioFooter from "../components/StudioFooter.jsx";
import ProcessIcon from "../components/ProcessIcon.jsx";
import ContactLinks from "../components/ContactLinks.jsx";
import PageHero from "../components/PageHero.jsx";
import RouteLink from "../components/AppLink.jsx";
import { T } from "../context/LanguageContext.jsx";
import SiteHeader from "../components/SiteHeader.jsx";
import { useSiteData } from "../context/SiteDataContext.jsx";
import { ContactForm } from "../features/contact/ContactForms.jsx";
import {
  OfficeList,
  TeamAvatars,
} from "../features/contact/ContactDetails.jsx";
export default function Page() {
  const { site } = useSiteData();
  return (
    <>
      {"\n\n    "}
      {"\n    "}
      <SiteHeader />
      {"\n\n    "}
      {"\n    "}
      <PageHero slug="contactus" baseClass="hero-band">
        {"\n        "}
        <div className={"hero-inner"}>
          {"\n            "}
          <div className={"breadcrumb"}>
            {"\n                "}
            <RouteLink href={"/"}>
              <T>{"SolveX"}</T>
            </RouteLink>
            {"\n                "}
            <span>
              <T>{"›"}</T>
            </span>
            {"\n                "}
            <span>
              <T>{"Contact Us"}</T>
            </span>
            {"\n            "}
          </div>
          {"\n            "}
          <div className={"hero-tag"}>
            {"\n                "}
            <span className={"tag-pulse"}></span>
            <T>{"\n                Let's build together\n            "}</T>
          </div>
          {"\n            "}
          <h1><T>Let's build</T><br /><em><T>what's next.</T></em></h1>
          {"\n            "}
          <p className="hero-desc"><T>Tell us what you want to build. We will help you find a clear, practical way forward.</T></p>
          {"\n        "}
        </div>
        {"\n    "}
      </PageHero>
      {"\n\n    "}
      {"\n    "}
      <div className={"content-wrap"} id={"form-section"}>
        {"\n\n        "}
        {"\n        "}
        <div className={"form-card"}>
          {"\n            "}
          <ContactForm />
          {"\n\n            "}

          {"\n        "}
        </div>
        {"\n\n        "}
        {"\n        "}
        <div className={"sidebar-label"} id={"contactSidebarLabel"}>
          <T>
            {site.contactPage.sidebarLabel || (
              <>
                <T>{"Contact details"}</T>
              </>
            )}
          </T>
        </div>
        {"\n        "}
        <div className={"sidebar"}>
          {"\n\n            "}
          {"\n            "}
          <div className={"card-team"} id={"teamCard"}>
            {"\n                "}
            <div className={"card-team-bg"}></div>
            {"\n                "}
            <h3 id={"contactTeamTitle"}>
              <T>
                {site.contactPage.teamTitle || (
                  <>
                    <T>{"Meet the team"}</T>
                  </>
                )}
              </T>
            </h3>
            {"\n                "}
            <p id={"contactTeamSubtitle"}>
              <T>
                {site.contactPage.teamSubtitle || (
                  <>
                    <T>{"Ready to discuss your project"}</T>
                  </>
                )}
              </T>
            </p>
            {"\n                "}
            <div className={"avatars"} id={"teamAvatars"}>
              <TeamAvatars />
            </div>
            {"\n                "}
            <div className={"online-row"}>
              {"\n                    "}
              <div className={"online-dot"}></div>
              {"\n                    "}
              <span id={"contactTeamStatus"}>
                <T>
                  {site.contactPage.teamStatus || "Start with a conversation"}
                </T>
              </span>
              {"\n                "}
            </div>
            {"\n            "}
          </div>
          {"\n\n            "}
          {"\n            "}
          <div className={"card-offices"} id={"offices"}>
            {"\n                "}
            <h3 id={"contactOfficesTitle"}>
              <T>
                {site.contactPage.officesTitle || (
                  <>
                    <T>{"Our Offices"}</T>
                  </>
                )}
              </T>
            </h3>
            {"\n                "}
            <div id={"officesList"}>
              <OfficeList>
                {"\n                    "}
                <div className={"office-item"}>
                  {"\n                        "}
                  <div className={"office-country"}>
                    <T>{"India"}</T>
                  </div>
                  {"\n                        "}
                  <address>
                    <T>{"Maharashtra,"}</T>
                    <br />
                    <T>{"Mumbai & Thane"}</T>
                  </address>
                  {"\n                        "}
                  <RouteLink
                    href={
                      "https://www.google.com/maps/search/?api=1&query=Mumbai+Thane%2C+Maharashtra%2C+India"
                    }
                    target={"_blank"}
                    rel={"noopener"}
                    className={"map-link"}
                  >
                    <T>{"Find on the map"}</T>
                  </RouteLink>
                  {"\n                    "}
                </div>
                {"\n                "}
              </OfficeList>
            </div>
            {"\n            "}
          </div>
          {"\n\n            "}
          {"\n            "}
          <div className="card-methods"><h3 id="contactMethodsTitle"><T>{site.contactPage.methodsTitle || "Other ways to reach us"}</T></h3><ContactLinks variant="methods" /></div>
          {"\n\n        "}
        </div>
        {"\n    "}
      </div>
      {"\n\n    "}
      {"\n    "}
      <section className={"process-wrap"}>
        {"\n        "}
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {"\n            "}
          <div className={"section-label"}>
            <T>{"How it works"}</T>
          </div>
          {"\n            "}
          <h2>
            <T>{"From first contact to delivered product"}</T>
          </h2>
          {"\n            "}
          <div className={"steps"}>
            {"\n                "}
            <div className={"step"}>
              {"\n                    "}
              <div className="step-icon"><ProcessIcon step={0} /></div>
              {"\n                    "}
              <div className={"step-n"}>
                <T>{"STEP 01"}</T>
              </div>
              {"\n                    "}
              <div className={"step-title"}>
                <T>{"Submit Your Request"}</T>
              </div>
              {"\n                    "}
              <div className={"step-body"}>
                <T>
                  {
                    "Fill out the form with your project idea, goals, and any relevant documents.\n                    "
                  }
                </T>
              </div>
              {"\n                "}
            </div>
            {"\n                "}
            <div className={"step"}>
              {"\n                    "}
              <div className="step-icon"><ProcessIcon step={1} /></div>
              {"\n                    "}
              <div className={"step-n"}>
                <T>{"STEP 02"}</T>
              </div>
              {"\n                    "}
              <div className={"step-title"}>
                <T>{"Discovery Call"}</T>
              </div>
              {"\n                    "}
              <div className={"step-body"}>
                <T>
                  {
                    "We schedule a call to deeply understand your vision and requirements."
                  }
                </T>
              </div>
              {"\n                "}
            </div>
            {"\n                "}
            <div className={"step"}>
              {"\n                    "}
              <div className="step-icon"><ProcessIcon step={2} /></div>
              {"\n                    "}
              <div className={"step-n"}>
                <T>{"STEP 03"}</T>
              </div>
              {"\n                    "}
              <div className={"step-title"}>
                <T>{"Proposal & Scope"}</T>
              </div>
              {"\n                    "}
              <div className={"step-body"}>
                <T>
                  {
                    "We deliver a tailored proposal with timeline, tech stack and transparent\n                        pricing."
                  }
                </T>
              </div>
              {"\n                "}
            </div>
            {"\n                "}
            <div className={"step"}>
              {"\n                    "}
              <div className="step-icon"><ProcessIcon step={3} /></div>
              {"\n                    "}
              <div className={"step-n"}>
                <T>{"STEP 04"}</T>
              </div>
              {"\n                    "}
              <div className={"step-title"}>
                <T>{"Kickoff & Build"}</T>
              </div>
              {"\n                    "}
              <div className={"step-body"}>
                <T>
                  {
                    "Your dedicated team begins development with agile sprints and regular\n                        updates."
                  }
                </T>
              </div>
              {"\n                "}
            </div>
            {"\n            "}
          </div>
          {"\n        "}
        </div>
        {"\n    "}
      </section>
      {"\n\n    "}
      {"\n    "}
      <section className={"trust-strip"}>
        {"\n        "}
        <p>
          <T>{"Expertise for your next step"}</T>
        </p>
        {"\n        "}
        <div className={"client-pills"}>
          {"\n            "}
          <div className={"pill"}>
            <T>{"Website & app development"}</T>
          </div>
          {"\n            "}
          <div className={"pill"}>
            <T>{"AI & automation"}</T>
          </div>
          {"\n            "}
          <div className={"pill"}>
            <T>{"Product design"}</T>
          </div>
          {"\n            "}
          <div className={"pill"}>
            <T>{"Cloud & DevOps"}</T>
          </div>
          {"\n            "}
          <div className={"pill"}>
            <T>{"Digital marketing & SEO"}</T>
          </div>
          {"\n            "}
          <div className={"pill"}>
            <T>{"QA & testing"}</T>
          </div>
          {"\n        "}
        </div>
        {"\n    "}
      </section>
      {"\n\n    "}
      {"\n    "}
      <StudioFooter />
      {"\n\n    "}
      {"\n    "}
      {"\n\n\n\n"}
    </>
  );
}
