import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { BagDrawer } from "@/features/bag/BagDrawer";
import { Stage } from "@/features/scene/Stage";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  title: { default: "FloopStore, tênis originais em 3D", template: "%s | FloopStore" },
  description:
    "Gire antes de calçar: tênis originais para ver em 3D, de todos os lados. Loja fictícia de portfólio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${archivo.variable} antialiased`}>
      <body className="relative">
        {children}
        <Stage />
        <BagDrawer />
      </body>
    </html>
  );
}
