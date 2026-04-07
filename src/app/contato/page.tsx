import type { Metadata } from "next";
import ContatoClient from "./ContatoClient";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com a Chroma Print Lab. Telefone, e-mail, endereco em Sao Paulo e formulario de contato. Estamos prontos para ajudar seu projeto de impressao 3D.",
  alternates: { canonical: "/contato" },
  openGraph: {
    title: "Contato | Chroma Print Lab",
    description:
      "Fale com a Chroma Print Lab. Telefone, e-mail e formulario de contato.",
    url: "/contato",
    type: "website",
  },
};

export default function ContatoPage() {
  return <ContatoClient />;
}
