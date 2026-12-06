import "./style.css";
import { Preferences } from "./preferences";
import localFont from "next/font/local";
import { pageMetadata, siteUrl } from "./site";

const atlasFont = localFont({
  src: "./fonts/manrope.woff2",
  weight: "200 800",
  variable: "--font-atlas",
  display: "swap",
});

export const metadata = pageMetadata(
  "Atlas ITCR",
  "Organigramas interactivos del ITCR y el movimiento estudiantil, asociaciones e historia.",
);

export default function Layout({ children }) {
  return (
    <html lang="es" className={atlasFont.variable} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('atlas-theme');if(t==='light'||t==='dark'){document.querySelector('meta[name="color-scheme"]').content=t;document.documentElement.style.colorScheme=t;}var l=localStorage.getItem('atlas-language');if(l==='en')document.documentElement.lang=l}catch(e){}`,
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Atlas ITCR",
              url: siteUrl,
              inLanguage: ["es", "en"],
            }).replace(/</g, "\\u003c"),
          }}
        />
        <Preferences>{children}</Preferences>
      </body>
    </html>
  );
}
