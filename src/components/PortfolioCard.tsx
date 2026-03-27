"use client";

import { Box } from "lucide-react";
import { motion } from "framer-motion";

export interface PortfolioProject {
  title: string;
  description: string;
  category: string;
  material: string;
  client: string;
  image: string;
}

interface PortfolioCardProps {
  project: PortfolioProject;
}

export default function PortfolioCard({ project }: PortfolioCardProps) {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-2xl bg-gray-100"
      whileHover="hovered"
      initial="idle"
    >
      {/* Image placeholder */}
      <div className="aspect-[4/3]">
        <div className="flex h-full w-full items-center justify-center">
          <Box className="h-16 w-16 text-gray-300" />
        </div>
      </div>

      {/* Badges */}
      <div className="absolute left-3 top-3 flex gap-2">
        <span className="rounded-full bg-primary-600 px-2.5 py-0.5 text-xs font-medium text-white">
          {project.category}
        </span>
        <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium text-gray-700 backdrop-blur-sm">
          {project.material}
        </span>
      </div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5"
        variants={{
          idle: { opacity: 0 },
          hovered: { opacity: 1 },
        }}
        transition={{ duration: 0.3 }}
      >
        <h3 className="text-lg font-semibold text-white">{project.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-gray-200 line-clamp-2">
          {project.description}
        </p>
        {project.client && (
          <p className="mt-2 text-xs text-gray-300">
            Cliente: {project.client}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}
