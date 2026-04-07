"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projects, portfolioCategories } from "@/data/portfolio";
import PortfolioCard from "@/components/PortfolioCard";
import SectionTitle from "@/components/SectionTitle";

export default function PortfolioClient() {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filteredProjects =
    activeCategory === "Todos"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-primary-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Portfolio</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Confira alguns dos projetos que ja realizamos para nossos clientes.
          </p>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Nossos Projetos"
            subtitle="Filtre por categoria para encontrar o que procura"
          />

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mt-8 mb-12">
            <button
              onClick={() => setActiveCategory("Todos")}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === "Todos"
                  ? "bg-primary-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Todos
            </button>
            {portfolioCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-primary-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Project Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <PortfolioCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <p className="text-center text-gray-500 mt-12">
              Nenhum projeto encontrado nesta categoria.
            </p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-800 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Quer um projeto como esses?
          </h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Entre em contato e transforme sua ideia em realidade.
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
