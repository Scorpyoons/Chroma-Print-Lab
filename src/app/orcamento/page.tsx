import type { Metadata } from "next";
import OrcamentoClient from "./OrcamentoClient";

export const metadata: Metadata = {
  title: "Solicite um Orcamento",
  description:
    "Solicite um orcamento gratuito para seu projeto de impressao 3D. Receba a resposta em ate 2 horas. Upload de arquivos STL, OBJ, 3MF e STEP.",
  alternates: { canonical: "/orcamento" },
  openGraph: {
    title: "Solicite um Orcamento | Chroma Print Lab",
    description:
      "Orcamento gratuito de impressao 3D em ate 2 horas. Envie seu arquivo e receba uma cotacao personalizada.",
    url: "/orcamento",
    type: "website",
  },
};

export default function OrcamentoPage() {
  return <OrcamentoClient />;
}
