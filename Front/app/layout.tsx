import "./globals.css";
import Smooth from "@/components/Smooth";
import Interacoes from "@/components/Interacoes";
import Nav from "@/components/Nav";
import PageTransition from "@/components/PageTransition";
import SiteFooter from "@/components/SiteFooter";
import { getSite } from "@/lib/site";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  return {
    title: "DEM DIGITAL — Criamos software para empresas angolanas",
    description: site.descricao_site,
    icons: {
      icon: [
        { url: "/logo.png", type: "image/png", sizes: "32x32" },
        { url: "/logo.png", type: "image/png", sizes: "48x48" },
        { url: "/logo.png", type: "image/png", sizes: "128x128" },
        { url: "/logo.png", type: "image/png", sizes: "256x256" },
        { url: "/logo.png", type: "image/png", sizes: "512x512" },
      ],
      shortcut: "/logo.png",
      apple: "/logo.png",
    },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const site = await getSite();
  const nomes = Object.fromEntries(site.produtos.map((p) => [p.id, p.nome]));
  return (
    <html lang="pt-AO">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <Smooth />
        <Interacoes />
        <Nav />
        <PageTransition nomes={nomes} />
        {children}
        <SiteFooter empresa={site.empresa} />
      </body>
    </html>
  );
}