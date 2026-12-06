export const metadata = {
  title: "Movimiento estudiantil · TEC Atlas",
  openGraph: {
    title: "Movimiento estudiantil · TEC Atlas",
    images: [`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/og/me.png`],
  },
};
export default function Layout({ children }) {
  return children;
}
