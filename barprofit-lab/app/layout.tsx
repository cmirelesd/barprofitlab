import "./globals.css";
export const metadata = {
  title: "BarProfit Lab — Diagnóstico de rentabilidad en bebidas",
  description: "Aumenta el margen de tu carta de bebidas sin subir precios. Programa limitado a 50 diagnósticos gratuitos.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
