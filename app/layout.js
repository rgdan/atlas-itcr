import "./style.css";
import { Preferences } from "./preferences";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://rgdan.github.io",
  ),
  title: "ITCR Atlas",
  description:
    "Una guía independiente de la organización del ITCR y su movimiento estudiantil.",
  openGraph: {
    title: "ITCR Atlas",
    description:
      "Explorá la organización del ITCR y su movimiento estudiantil.",
    images: [`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/og/atlas.png`],
  },
};

export default function Layout({ children }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('atlas-theme');if(t==='light'||t==='dark')document.querySelector('meta[name="color-scheme"]').content=t;var l=localStorage.getItem('atlas-language');if(l==='en')document.documentElement.lang=l}catch(e){}`,
          }}
        />
      </head>
      <body>
        <Preferences>{children}</Preferences>
      </body>
    </html>
  );
}
