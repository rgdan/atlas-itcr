export const metadata = {
  title: "Institución TEC · TEC Atlas",
  openGraph: {
    title: "Institución TEC · TEC Atlas",
    images: [`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/og/tec.png`],
  },
};
export default function Layout({ children }) {
  return children;
}
