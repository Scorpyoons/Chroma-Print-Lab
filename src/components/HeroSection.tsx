"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/15 rounded-full blur-3xl animate-pulse delay-1000" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-accent-500/20 text-accent-400 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              Impressao 3D Profissional
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Transforme suas{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-accent-500">
                ideias
              </span>{" "}
              em objetos reais
            </h1>
            <p className="text-lg md:text-xl text-primary-200 mb-8 max-w-lg">
              Da prototipagem a producao em serie, oferecemos solucoes completas
              em impressao 3D com qualidade profissional e entrega rapida.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/orcamento"
                className="inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all hover:scale-105"
              >
                Solicitar Orcamento <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors"
              >
                <Play className="w-5 h-5" /> Ver Portfolio
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-6 mt-10 text-primary-300 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                Orcamento em ate 2h
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                Envio para todo Brasil
              </div>
            </div>
          </motion.div>

          {/* 3D visual placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative w-96 h-96">
              {/* Stylized 3D printer illustration using CSS */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/30 to-accent-500/30 rounded-3xl backdrop-blur-sm border border-white/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="relative">
                    {/* Cube layers animation */}
                    <motion.div
                      animate={{ rotateY: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="w-32 h-32 mx-auto"
                      style={{ perspective: "500px" }}
                    >
                      <div className="w-full h-full bg-gradient-to-br from-accent-400 to-accent-600 rounded-2xl shadow-2xl shadow-accent-500/30" />
                    </motion.div>
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="mt-4"
                    >
                      <div className="w-40 h-1 bg-gradient-to-r from-transparent via-accent-400 to-transparent mx-auto rounded-full" />
                    </motion.div>
                  </div>
                  <p className="text-white/60 mt-6 text-sm font-medium">
                    Precisao de ate 0.05mm
                  </p>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-accent-500 text-white p-3 rounded-xl shadow-lg"
              >
                <span className="text-xs font-bold">FDM</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-primary-500 text-white p-3 rounded-xl shadow-lg"
              >
                <span className="text-xs font-bold">SLA</span>
              </motion.div>
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute top-1/2 -right-8 bg-white text-primary-700 p-3 rounded-xl shadow-lg"
              >
                <span className="text-xs font-bold">PETG</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
