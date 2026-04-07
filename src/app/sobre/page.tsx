import type { Metadata } from "next";
import Link from "next/link";
import { Target, Eye, Heart, Cpu } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheca a Chroma Print Lab: nossa historia, missao, equipe e tecnologias de impressao 3D.",
  alternates: { canonical: "/sobre" },
  openGraph: {
    title: "Sobre | Chroma Print Lab",
    description:
      "Nossa historia, missao, valores, equipe e tecnologias de impressao 3D.",
    url: "/sobre",
    type: "website",
  },
};

const timeline = [
  {
    year: "2020",
    title: "Fundacao",
    description:
      "A Chroma Print Lab nasceu em uma pequena garagem com uma unica impressora 3D e um grande sonho.",
  },
  {
    year: "2021",
    title: "Primeiro Laboratorio",
    description:
      "Mudamos para nosso primeiro espaco comercial e adquirimos 5 impressoras profissionais.",
  },
  {
    year: "2022",
    title: "Expansao de Servicos",
    description:
      "Lancamos servicos de acabamento, pintura e consultoria em design para impressao 3D.",
  },
  {
    year: "2023",
    title: "Marco de 10.000 Pecas",
    description:
      "Atingimos a marca de 10.000 pecas produzidas e expandimos para impressao em resina.",
  },
  {
    year: "2024",
    title: "Loja Online",
    description:
      "Inauguramos nossa loja online e iniciamos vendas para todo o Brasil.",
  },
];

const values = [
  {
    icon: <Target className="w-8 h-8" />,
    title: "Missao",
    description:
      "Democratizar o acesso a impressao 3D de alta qualidade, tornando a tecnologia acessivel para empresas e pessoas.",
  },
  {
    icon: <Eye className="w-8 h-8" />,
    title: "Visao",
    description:
      "Ser referencia nacional em servicos de impressao 3D, reconhecida pela qualidade, inovacao e atendimento.",
  },
  {
    icon: <Heart className="w-8 h-8" />,
    title: "Valores",
    description:
      "Qualidade sem compromisso, inovacao constante, transparencia nas relacoes e compromisso com prazos.",
  },
];

const team = [
  {
    name: "Marcos Teixeira",
    role: "CEO & Fundador",
    initials: "MT",
    color: "bg-primary-600",
  },
  {
    name: "Ana Silva",
    role: "Diretora de Producao",
    initials: "AS",
    color: "bg-accent-500",
  },
  {
    name: "Carlos Mendes",
    role: "Designer 3D Senior",
    initials: "CM",
    color: "bg-primary-800",
  },
  {
    name: "Julia Santos",
    role: "Atendimento ao Cliente",
    initials: "JS",
    color: "bg-accent-600",
  },
];

const printers = [
  {
    name: "Creality Ender 3 V3",
    type: "FDM",
    description: "Impressora confiavel para prototipagem rapida e pecas em PLA/PETG.",
  },
  {
    name: "Bambu Lab X1C",
    type: "FDM",
    description:
      "Alta velocidade e precisao com troca automatica de materiais e calibracao inteligente.",
  },
  {
    name: "Elegoo Saturn 3",
    type: "Resina (MSLA)",
    description:
      "Impressao em resina com alta resolucao para pecas detalhadas e miniaturas.",
  },
  {
    name: "Formlabs Form 3+",
    type: "Resina (SLA)",
    description:
      "Qualidade industrial com acabamento impecavel para prototipos e pecas finais.",
  },
];

export default function SobrePage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="bg-primary-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Sobre a Chroma Print Lab
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Transformando ideias em objetos reais desde 2020.
          </p>
        </div>
      </section>

      {/* Company Story / Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <SectionTitle
            title="Nossa Historia"
            subtitle="Uma jornada de inovacao e crescimento"
          />
          <div className="mt-12 relative">
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-primary-200" />
            <div className="space-y-12">
              {timeline.map((item, idx) => (
                <div
                  key={item.year}
                  className={`relative flex flex-col md:flex-row ${
                    idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } items-start md:items-center gap-4`}
                >
                  <div className="flex-1 md:text-right order-2 md:order-none">
                    {idx % 2 === 0 && (
                      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {item.description}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="relative z-10 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold shrink-0">
                    {item.year.slice(2)}
                  </div>
                  <div className="flex-1 order-3 md:order-none">
                    {idx % 2 !== 0 && (
                      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {item.description}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Missao, Visao e Valores"
            subtitle="O que nos guia todos os dias"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {values.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 text-center"
              >
                <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Nossa Equipe"
            subtitle="Profissionais apaixonados por tecnologia"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {team.map((member) => (
              <div
                key={member.name}
                className="text-center"
              >
                <div
                  className={`w-24 h-24 ${member.color} text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4`}
                >
                  {member.initials}
                </div>
                <h3 className="font-bold text-gray-900">{member.name}</h3>
                <p className="text-sm text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Nossas Tecnologias"
            subtitle="Equipamentos de ponta para resultados excepcionais"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
            {printers.map((printer) => (
              <div
                key={printer.name}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 flex items-start gap-4"
              >
                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center shrink-0">
                  <Cpu className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{printer.name}</h3>
                  <span className="text-xs font-medium text-accent-500">
                    {printer.type}
                  </span>
                  <p className="text-sm text-gray-600 mt-1">
                    {printer.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-800 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Vamos conversar?
          </h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Entre em contato e descubra como podemos ajudar seu projeto.
          </p>
          <Link
            href="/contato"
            className="inline-block bg-accent-500 hover:bg-accent-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Fale Conosco
          </Link>
        </div>
      </section>
    </>
  );
}
