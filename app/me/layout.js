export const metadata = {
  title: "Movimiento estudiantil · ITCR Atlas",
  openGraph: {
    title: "Movimiento estudiantil · ITCR Atlas",
    images: [`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/og/me.png`],
  },
};
export default function Layout({ children }) {
  return children;
}
