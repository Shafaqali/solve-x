import { createContext, useContext, useState, useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import metadata from "../data/metadata.json";
import { useLanguage } from "./LanguageContext.jsx";

const Context = createContext(() => {});

// Browser tab titles remain available while the new SEO setup is pending.
export function MetadataProvider({ slug, children }) {
  const location = useLocation();
  const { t } = useLanguage();
  const [override, setOverride] = useState(null);
  const route = location.pathname + location.search;
  const title = (override?.route === route && override.meta?.title) || metadata[slug]?.title || "SolveX";
  useLayoutEffect(() => {
    document.title = slug === "admin" ? title : t(title);
  }, [title, slug, t]);
  return <Context.Provider value={setOverride}>
    {children}
    {["admin", "not-found"].includes(slug) && <meta name="robots" content="noindex, nofollow" />}
  </Context.Provider>;
}

export function useMetadata(meta) {
  const setOverride = useContext(Context);
  const location = useLocation();
  const key = JSON.stringify(meta);
  useEffect(() => {
    if (!meta) return;
    setOverride({ route: location.pathname + location.search, meta });
    return () => setOverride(null);
  }, [key, location.pathname, location.search, setOverride]);
}
