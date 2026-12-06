export const metadata = {
  title: "Institución ITCR · ITCR Atlas",
  openGraph: {
    title: "Institución ITCR · ITCR Atlas",
    images: [`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/og/itcr.png`],
  },
};
export default function Layout({ children }) {
  return children;
}
