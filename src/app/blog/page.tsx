import type { Metadata } from "next";
import Link from "next/link";
import { Clock, User, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blog";
import SectionTitle from "@/components/SectionTitle";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artigos, tutoriais e novidades sobre impressao 3D, materiais e tecnologias.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog | Chroma Print Lab",
    description:
      "Artigos, tutoriais e novidades sobre impressao 3D, materiais e tecnologias.",
    url: "/blog",
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="bg-primary-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Artigos, tutoriais e novidades sobre o mundo da impressao 3D.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Ultimos Artigos"
            subtitle="Fique por dentro das novidades"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-lg transition-shadow group"
              >
                {/* Image Placeholder */}
                <div className="bg-gray-100 h-48 flex items-center justify-center">
                  <div className="text-gray-400 text-sm">Imagem do Artigo</div>
                </div>

                <div className="p-6">
                  {/* Category Badge */}
                  <span className="inline-block bg-primary-100 text-primary-700 text-xs font-semibold px-2.5 py-1 rounded-full mb-3">
                    {post.category}
                  </span>

                  <h2 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                    <div className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </div>
                    <span>{post.date}</span>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors"
                  >
                    Ler mais
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
