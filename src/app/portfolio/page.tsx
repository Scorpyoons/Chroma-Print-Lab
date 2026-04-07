import type { Metadata } from "next";
import PortfolioClient from "./PortfolioClient";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Conheca alguns dos projetos de impressao 3D que ja realizamos. Cases de prototipagem industrial, decorativa, educacional e medica.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    title: "Portfolio | Chroma Print Lab",
    description:
      "Cases reais de impressao 3D para clientes industriais, medicos, educacionais e mais.",
    url: "/portfolio",
    type: "website",
  },
};

export default function PortfolioPage() {
  return <PortfolioClient />;
}
