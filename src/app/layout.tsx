import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { BagDrawer } from "@/components/BagDrawer";
import { Stage } from "@/components/Stage";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  title: { default: "Nike Store, projeto conceitual", template: "%s | Nike Store, projeto conceitual" },
  description: "Loja de tênis em 3D. Projeto de portfólio, sem vínculo com a Nike.",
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
