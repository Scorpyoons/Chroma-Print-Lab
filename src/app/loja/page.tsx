import type { Metadata } from "next";
import LojaClient from "./LojaClient";

export const metadata: Metadata = {
  title: "Loja",
  description:
    "Loja online com produtos impressos em 3D prontos para entrega. Decoracao, utilidades, miniaturas e organizadores em PLA, ABS, PETG e mais.",
  alternates: { canonical: "/loja" },
  openGraph: {
    title: "Loja | Chroma Print Lab",
    description:
      "Produtos impressos em 3D prontos para compra. Decoracao, utilidades, miniaturas e mais.",
    url: "/loja",
    type: "website",
  },
};

export default function LojaPage() {
  return <LojaClient />;
}
