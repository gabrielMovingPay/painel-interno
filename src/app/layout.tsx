import type { Metadata } from "next";
import { Figtree, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Painel Interno MovingPay · Resumo do Projeto",
  description:
    "Reunião de alinhamento — 07/12/2026. Objetivo, requisitos, telas e parâmetros de avaliação.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${figtree.variable}`}>
      <body>{children}</body>
    </html>
  );
}
