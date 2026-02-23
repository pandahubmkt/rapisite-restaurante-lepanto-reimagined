import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Restaurante Lepanto | Alta Gastronomia & Sofisticação",
  description: "Experiência gastronômica inesquecível com pratos premium e atendimento de excelência. Peça seu delivery de luxo agora.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
      </body>
    </html>
  );
}
