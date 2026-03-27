import Link from "next/link";
import { ArrowRight, Layers, Zap, Shield, Users } from "lucide-react";
import { services } from "@/data/services";
import { products } from "@/data/products";
import { testimonials } from "@/data/testimonials";
import { projects } from "@/data/portfolio";
import ServiceCard from "@/components/ServiceCard";
import ProductCard from "@/components/ProductCard";
import TestimonialCard from "@/components/TestimonialCard";
import PortfolioCard from "@/components/PortfolioCard";
import SectionTitle from "@/components/SectionTitle";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      <HeroSection />

      {/* Services */}
      <section id="servicos" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Nossos Servicos"
            subtitle="Solucoes completas em impressao 3D para o seu projeto"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {services.map((service) => (
              <ServiceCard key={service.slug} {...service} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/servicos"
              className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors"
            >
              Ver todos os servicos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Layers, value: "5.000+", label: "Projetos Realizados" },
              { icon: Users, value: "1.200+", label: "Clientes Satisfeitos" },
              { icon: Zap, value: "24h", label: "Entrega Expressa" },
              { icon: Shield, value: "100%", label: "Garantia de Qualidade" },
            ].map((stat) => (
              <div key={stat.label}>
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-accent-400" />
                <div className="text-3xl md:text-4xl font-bold mb-1">{stat.value}</div>
                <div className="text-primary-200 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Portfolio"
            subtitle="Confira alguns dos nossos projetos recentes"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {featuredProjects.map((project) => (
              <PortfolioCard key={project.id} project={project} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold"
            >
              Ver Portfolio Completo <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Produtos em Destaque"
            subtitle="Pecas prontas para compra com entrega em todo o Brasil"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/loja"
              className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors"
            >
              Ver todos os produtos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="O que nossos clientes dizem"
            subtitle="Depoimentos de quem ja utilizou nossos servicos"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-primary-700 to-primary-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Tem um projeto em mente?
          </h2>
          <p className="text-xl text-primary-200 mb-8">
            Solicite um orcamento gratuito e transforme sua ideia em realidade com impressao 3D.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/orcamento"
              className="bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors"
            >
              Solicitar Orcamento Gratis
            </Link>
            <Link
              href="/contato"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition-colors"
            >
              Fale Conosco
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
