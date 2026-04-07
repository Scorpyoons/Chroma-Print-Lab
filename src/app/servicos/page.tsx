import type { Metadata } from "next";
import Link from "next/link";
import { Printer, Droplets, PenTool, Rocket, Factory, Paintbrush } from "lucide-react";
import { services } from "@/data/services";
import { materials } from "@/data/materials";
import { faqs } from "@/data/faq";
import SectionTitle from "@/components/SectionTitle";
import { FAQAccordion } from "./FAQAccordion";
import { FAQJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Servicos",
  description:
    "Conheca nossos servicos de impressao 3D profissional: prototipagem rapida, pecas funcionais, producao em serie, acabamento e pintura.",
  alternates: { canonical: "/servicos" },
  openGraph: {
    title: "Servicos | Chroma Print Lab",
    description:
      "Servicos profissionais de impressao 3D: FDM, resina, modelagem, prototipagem rapida e producao em serie.",
    url: "/servicos",
    type: "website",
  },
};

const iconMap: Record<string, React.ReactNode> = {
  Printer: <Printer className="w-8 h-8" />,
  Droplets: <Droplets className="w-8 h-8" />,
  PenTool: <PenTool className="w-8 h-8" />,
  Rocket: <Rocket className="w-8 h-8" />,
  Factory: <Factory className="w-8 h-8" />,
  Paintbrush: <Paintbrush className="w-8 h-8" />,
};

const processSteps = [
  {
    number: 1,
    title: "Briefing",
    description: "Entendemos suas necessidades e requisitos do projeto.",
  },
  {
    number: 2,
    title: "Modelagem",
    description: "Criamos ou ajustamos o modelo 3D para impressao.",
  },
  {
    number: 3,
    title: "Impressao",
    description: "Produzimos sua peca com a tecnologia ideal.",
  },
  {
    number: 4,
    title: "Acabamento",
    description: "Lixamento, pintura e tratamentos de superficie.",
  },
  {
    number: 5,
    title: "Entrega",
    description: "Embalagem cuidadosa e envio rapido para voce.",
  },
];

export default function ServicosPage() {
  return (
    <>
      <FAQJsonLd items={faqs.map((f) => ({ question: f.question, answer: f.answer }))} />
      {/* Hero Banner */}
      <section className="bg-primary-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Nossos Servicos
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Solucoes completas em impressao 3D para transformar suas ideias em
            realidade.
          </p>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="O que oferecemos"
            subtitle="Servicos especializados para cada necessidade"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {services.map((service) => (
              <div
                key={service.slug}
                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center mb-4">
                  {iconMap[service.icon] || <Printer className="w-8 h-8" />}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                {service.features && service.features.length > 0 && (
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-gray-700"
                      >
                        <span className="text-accent-500 mt-0.5">&#10003;</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Materiais"
            subtitle="Trabalhamos com os melhores materiais do mercado"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {materials.map((material) => (
              <div
                key={material.name}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {material.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {material.description}
                </p>
                {material.properties && material.properties.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {material.properties.map((prop, idx) => (
                      <span
                        key={idx}
                        className="bg-primary-100 text-primary-700 text-xs font-medium px-2.5 py-1 rounded-full"
                      >
                        {prop}
                      </span>
                    ))}
                  </div>
                )}
                {material.applications && material.applications.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase mb-1">
                      Aplicacoes
                    </p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {material.applications.map((app, idx) => (
                        <li key={idx}>- {app}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Nosso Processo"
            subtitle="Do briefing a entrega, acompanhe cada etapa"
          />
          <div className="flex flex-col md:flex-row items-start justify-between gap-8 mt-12">
            {processSteps.map((step, idx) => (
              <div key={step.number} className="flex-1 text-center relative">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-600">{step.description}</p>
                {idx < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-primary-200" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <SectionTitle
            title="Perguntas Frequentes"
            subtitle="Tire suas duvidas sobre nossos servicos"
          />
          <div className="mt-12">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-800 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pronto para comecar seu projeto?
          </h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Solicite um orcamento gratuito e receba uma resposta em ate 2 horas.
          </p>
          <Link
            href="/orcamento"
            className="inline-block bg-accent-500 hover:bg-accent-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Solicitar Orcamento
          </Link>
        </div>
      </section>
    </>
  );
}
