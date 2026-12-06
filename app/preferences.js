"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Context = createContext();
export const useLanguage = () => useContext(Context);
const icons = {
  system: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="1" />
      <path d="M8 21h8M12 17v4" />
    </>
  ),
  light: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </>
  ),
  dark: <path d="M20.8 13.1A9 9 0 0 1 10.9 3.2a9 9 0 1 0 9.9 9.9Z" />,
};
export function Preferences({ children }) {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (previousPath.current !== pathname) {
      const main = document.querySelector("main");
      main?.setAttribute("tabindex", "-1");
      main?.focus({ preventScroll: true });
    }
    previousPath.current = pathname;
  }, [pathname]);
  const [lang, setLang] = useState("es");
  const [theme, setTheme] = useState("system");
  useEffect(() => {
    try {
      setLang(localStorage.getItem("atlas-language") === "en" ? "en" : "es");
      const savedTheme = localStorage.getItem("atlas-theme");
      setTheme(["light", "dark"].includes(savedTheme) ? savedTheme : "system");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  function language(value) {
    setLang(value);
    try {
      localStorage.setItem("atlas-language", value);
    } catch {}
  }
  function changeTheme(value) {
    setTheme(value);
    document.documentElement.style.colorScheme =
      value === "system" ? "light dark" : value;
    document.querySelector('meta[name="color-scheme"]').content =
      value === "system" ? "light dark" : value;
    try {
      if (value === "system") localStorage.removeItem("atlas-theme");
      else localStorage.setItem("atlas-theme", value);
    } catch {}
  }
  useEffect(() => {
    const sync = (e) => {
      if (e.key === "atlas-theme") {
        const value = ["light", "dark"].includes(e.newValue)
          ? e.newValue
          : "system";
        setTheme(value);
        document.documentElement.style.colorScheme =
          value === "system" ? "light dark" : value;
        document.querySelector('meta[name="color-scheme"]').content =
          value === "system" ? "light dark" : value;
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  const t = (es, en) => (lang === "es" ? es : en);
  return (
    <Context.Provider value={{ lang, t }}>
      <a className="skip" href="#main">
        {t("Saltar al contenido", "Skip to content")}
      </a>
      <header className="header wrap">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="m4 20 8-16 8 16M7 14h10" />
              <circle cx="4" cy="20" r="2" fill="currentColor" />
              <circle cx="12" cy="4" r="2" fill="currentColor" />
              <circle cx="20" cy="20" r="2" fill="currentColor" />
            </svg>
          </span>
          Atlas ITCR
        </Link>
        <div className="header-controls">
          <div className="languages" aria-label={t("Idioma", "Language")}>
            <button
              type="button"
              aria-pressed={lang === "es"}
              onClick={() => language("es")}
            >
              ES
            </button>
            <button
              type="button"
              aria-pressed={lang === "en"}
              onClick={() => language("en")}
            >
              EN
            </button>
          </div>
          <div className="themes">
            <button
              type="button"
              onClick={() =>
                changeTheme(
                  theme === "system"
                    ? "light"
                    : theme === "light"
                      ? "dark"
                      : "system",
                )
              }
              aria-label={`${t("Tema", "Theme")}: ${{ light: t("claro", "light"), dark: t("oscuro", "dark"), system: t("sistema", "system") }[theme]}. ${t("Cambiar tema", "Change theme")}`}
              title={t("Cambiar tema", "Change theme")}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                {icons[theme]}
              </svg>
            </button>
          </div>
        </div>
      </header>
      {children}
      <footer className="wrap footer">
        {t("Sin afiliación con el ITCR.", "Not affiliated with ITCR.")}
      </footer>
    </Context.Provider>
  );
}
