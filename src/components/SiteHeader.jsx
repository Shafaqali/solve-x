import { NoTranslate } from "../context/LanguageContext.jsx";
import RouteLink from "./AppLink.jsx";
import { T } from "../context/LanguageContext.jsx";
import Localized from "./Localized.jsx";
import { useEffect, useRef, useState } from "react";
import offerings from "../data/offerings.js";
import { usePageSlug } from "../lib/PageContext.js";
import LanguagePicker from "./LanguagePicker.jsx";
import { useLocation } from "react-router-dom";
import { assetUrl } from "../lib/paths.js";
export function BrandMark(props) {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true" {...props}>
      <path d="M4 6h12l28 36H32L4 6Z" fill="#287CFF" />
      <path d="M32 6h12L29 25l-6-8L32 6Z" fill="#67DDFF" />
      <path d="m19 24 6 8-9 10H4l15-18Z" fill="#67DDFF" />
    </svg>
  );
}
export function Logo({ className = "logo" }) {
  return (
    <NoTranslate>
      <RouteLink href="/" className={`${className} solvex-tech-logo`} aria-label="SolveX home">
        <img src={assetUrl("assets/solvex-tech-agency.png")} alt="SolveX — The Tech Agency" width="220" height="64" />
      </RouteLink>
    </NoTranslate>
  );
}
const links = {
  Work: [
    ["All projects", "/projects"],
    ["Cloud ecosystem for EV charging", "/ev-charging"],
    ["AI-Based Market Access Tool", "/market-access"],
    ["Multi-currency Wallet", "/multi-currency-wallet"],
  ],
  Services: offerings.map((service) => [service.name, service.href]),
  Studio: [
    ["Who We Are", "/who-we-are"],
    ["Our people", "/leadership"],
    ["Careers", "/careers"],
    ["Contact", "/contact"],
  ],
  Insights: [
    ["Journal", "/blog"],
    ["News", "/news"],
    ["Open source", "/opensource"],
  ],
};
function Arrow() {
  return (
    <svg viewBox="0 0 10 6" fill="none" aria-hidden="true">
      <path
        d="M1 1L5 5L9 1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
export default function SiteHeader({ projectBack = false }) {
  const location = useLocation();
  const slug = usePageSlug();
  const header = useRef(null);
  const mobileMenu = useRef(null);
  const closeTimer = useRef(null);
  const [dropdown, setDropdown] = useState(null);
  const [mobile, setMobile] = useState(false);
  const [mobileGroup, setMobileGroup] = useState(null);
  const [menuTop, setMenuTop] = useState(68);
  const cancelClose = () => clearTimeout(closeTimer.current);
  const openDropdown = (name) => {
    cancelClose();
    setDropdown(name);
  };
  useEffect(() => {
    clearTimeout(closeTimer.current);
    setDropdown(null);
    setMobile(false);
    setMobileGroup(null);
  }, [location.pathname, location.search, location.hash]);
  useEffect(() => {
    const close = (event) => {
      if (!header.current?.contains(event.target)) setDropdown(null);
    };
    const escape = (event) => {
      if (event.key === "Escape") {
        setDropdown(null);
        setMobile(false);
      }
    };
    const resize = () => {
      if (innerWidth > 1024) setMobile(false);
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", resize);
    return () => {
      clearTimeout(closeTimer.current);
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("resize", resize);
    };
  }, []);
  useEffect(() => {
    if (!mobile) return;
    const previous = document.body.style.overflow;
    const trigger = document.activeElement;
    document.body.style.overflow = "hidden";
    const measure = () =>
      setMenuTop(
        Math.max(0, header.current?.getBoundingClientRect().bottom || 68),
      );
    measure();
    const observer = new ResizeObserver(measure);
    if (header.current) observer.observe(header.current);
    window.visualViewport?.addEventListener("resize", measure);
    const frame = requestAnimationFrame(() =>
      mobileMenu.current
        ?.querySelector("button")
        ?.focus({ preventScroll: true }),
    );
    const trapFocus = (event) => {
      if (event.key !== "Tab") return;
      const controls = [
        ...header.current.querySelectorAll("a,button,input"),
        ...mobileMenu.current.querySelectorAll("a,button,input"),
      ].filter(
        (element) =>
          element.getClientRects().length &&
          !element.disabled &&
          element.tabIndex !== -1,
      );
      const first = controls[0],
        last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", trapFocus);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.visualViewport?.removeEventListener("resize", measure);
      document.removeEventListener("keydown", trapFocus);
      document.body.style.overflow = previous;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [mobile]);
  const link = ([name, href]) => (
    <RouteLink
      key={href}
      href={href}
      aria-current={
        href ===
        (slug === "index"
          ? "/"
          : slug === "contactus"
            ? "/contact"
            : "/" + slug)
          ? "page"
          : undefined
      }
    >
      <T>{name}</T>
    </RouteLink>
  );
  const allServices = (
    <RouteLink
      className="service-menu-all"
      href="/services"
      aria-current={slug === "services" ? "page" : undefined}
    >
      <T>{" Explore all services "}</T>
      <span aria-hidden="true">
        <T>{"\u2197"}</T>
      </span>
    </RouteLink>
  );
  const groups = ["What we do"];
  return (
    <>
      <header
        className="hdr"
        data-react-header=""
        data-service-header=""
        ref={header}
      >
        <div className="hdr-inner">
          <Logo />
          <Localized>
            <nav aria-label="Main navigation">
              <T>
                {Object.entries(links).map(([name, items]) => (
                  <div
                    key={name}
                    className={`ndrop${name === "Services" ? " service-nav-group" : ""}${dropdown === name ? " open" : ""}`}
                    onPointerEnter={(event) => {
                      if (
                        event.pointerType !== "touch" &&
                        matchMedia("(hover: hover)").matches
                      )
                        openDropdown(name);
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType === "touch") return;
                      cancelClose();
                      closeTimer.current = setTimeout(
                        () =>
                          setDropdown((current) =>
                            current === name ? null : current,
                          ),
                        220,
                      );
                    }}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) {
                        cancelClose();
                        setDropdown((current) =>
                          current === name ? null : current,
                        );
                      }
                    }}
                    onKeyDown={(event) => {
                      if (
                        event.key === "ArrowDown" &&
                        event.target.classList.contains("nbtn")
                      ) {
                        event.preventDefault();
                        openDropdown(name);
                        const group = event.currentTarget;
                        requestAnimationFrame(() =>
                          group.querySelector(".drop a")?.focus(),
                        );
                      } else if (event.key === "Escape") {
                        cancelClose();
                        setDropdown(null);
                        event.currentTarget.querySelector(".nbtn")?.focus();
                      }
                    }}
                  >
                    <button
                      className="nbtn"
                      type="button"
                      aria-expanded={dropdown === name}
                      aria-haspopup="true"
                      aria-controls={`nav-${name.toLowerCase().replaceAll(" ", "-")}`}
                      onClick={(event) => {
                        cancelClose();
                        setDropdown(
                          event.detail &&
                            matchMedia("(hover: hover) and (pointer: fine)")
                              .matches
                            ? name
                            : dropdown === name
                              ? null
                              : name,
                        );
                      }}
                    >
                      <T>{name}</T>
                      <Arrow />
                    </button>
                    <div
                      className={`drop${name === "Services" ? " service-menu" : ""}`}
                      id={`nav-${name.toLowerCase().replaceAll(" ", "-")}`}
                    >
                      <T>
                        {name === "Services" ? (
                          <>
                            <T>{allServices}</T>
                            <div className="service-menu-columns">
                              <T>
                                {groups.map((group) => (
                                  <div key={group}>
                                    <p className="service-menu-label">
                                      <T>{group}</T>
                                    </p>
                                    <T>
                                      {offerings.map((service) =>
                                        link([service.name, service.href]),
                                      )}
                                    </T>
                                  </div>
                                ))}
                              </T>
                            </div>
                          </>
                        ) : (
                          items.map(link)
                        )}
                      </T>
                    </div>
                  </div>
                ))}
              </T>
            </nav>
          </Localized>
          <div className="hdr-right">
            <LanguagePicker />
            {projectBack ? (
              <RouteLink className="btn-git" href="/#sec-projects">
                <T>{" ← All projects "}</T>
              </RouteLink>
            ) : (
              <RouteLink className="btn-git" href="/contact#form-section">
                <T>{" Let's talk "}</T><span className="sx-header-arrow" aria-hidden="true">&#8599;</span>
              </RouteLink>
            )}
          </div>
          <Localized>
            <button
              type="button"
              className={`hamburger${mobile ? " open" : ""}`}
              id="hamburger"
              aria-label="Menu"
              aria-controls="mobileMenu"
              aria-expanded={mobile}
              onClick={() => setMobile((value) => !value)}
            >
              <span />
              <span />
              <span />
            </button>
          </Localized>
        </div>
      </header>
      <div
        className={`mobile-menu${mobile ? " open" : ""}`}
        id="mobileMenu"
        data-react-mobile=""
        role="navigation"
        aria-label="Mobile navigation"
        hidden={!mobile}
        ref={mobileMenu}
        style={{ "--mobile-menu-top": `${menuTop}px` }}
      >
        <T>
          {Object.entries(links).map(([name, items]) => (
            <div className="mob-item" key={name}>
              <button
                className={`mob-link${mobileGroup === name ? " active" : ""}`}
                type="button"
                data-mobile-toggle=""
                aria-expanded={mobileGroup === name}
                aria-controls={`mobile-group-${name.toLowerCase().replaceAll(" ", "-")}`}
                onClick={() =>
                  setMobileGroup(mobileGroup === name ? null : name)
                }
              >
                <T>{name}</T>
                <Arrow />
              </button>
              <div
                className={`mob-sub${mobileGroup === name ? " open" : ""}`}
                id={`mobile-group-${name.toLowerCase().replaceAll(" ", "-")}`}
                hidden={mobileGroup !== name}
                onClick={(event) => {
                  if (event.target.closest("a")) setMobile(false);
                }}
              >
                <T>
                  {name === "Services" ? (
                    <>
                      <T>{allServices}</T>
                      <T>
                        {groups.map((group) => (
                          <div key={group}>
                            <p className="service-mobile-label">
                              <T>{group}</T>
                            </p>
                            <T>
                              {offerings.map((service) =>
                                link([service.name, service.href]),
                              )}
                            </T>
                          </div>
                        ))}
                      </T>
                    </>
                  ) : (
                    items.map(link)
                  )}
                </T>
              </div>
            </div>
          ))}
        </T>
        <RouteLink
          href={projectBack ? "/#sec-projects" : "/contact#form-section"}
          className="mob-cta"
          onClick={() => setMobile(false)}
        >
          <T>{projectBack ? " ← All projects " : " Get in touch "}</T>
        </RouteLink>
      </div>
    </>
  );
}
