"use client";
import Link from "next/link";
import { useLanguage } from "./preferences";
export default function NotFound() {
  const { t } = useLanguage();
  return (
    <main id="main" className="missing-page wrap">
      <svg
        width="180"
        height="120"
        viewBox="0 0 180 120"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M25 20v45h55m40 0h35v35"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="5 6"
        />
        <circle cx="25" cy="20" r="9" fill="currentColor" />
        <circle cx="155" cy="100" r="9" stroke="currentColor" strokeWidth="2" />
      </svg>
      <p>404</p>
      <h1>{t("Esta ruta no existe.", "This route does not exist.")}</h1>
      <Link href="/">{t("Volver al atlas", "Back to the atlas")} ↗</Link>
    </main>
  );
}
