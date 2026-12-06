import NotFoundContent from "./not-found-content";
export const metadata = {
  title: "Ruta no encontrada · Atlas ITCR",
  description:
    "Esta ruta no existe. Volvé al atlas del ITCR y el movimiento estudiantil.",
  robots: { index: false },
};
export default function NotFound() {
  return <NotFoundContent />;
}
