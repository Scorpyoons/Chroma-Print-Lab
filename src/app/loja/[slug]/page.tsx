import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Package, Ruler, Layers } from "lucide-react";
import { products } from "@/data/products";
import SectionTitle from "@/components/SectionTitle";
import AddToCartButton from "./AddToCartButton";
import { ProductJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import { formatPrice } from "@/lib/utils";
import { siteConfig } from "@/config/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return { title: "Produto nao encontrado" };
  }

  const url = `/loja/${product.slug}`;
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${product.name} | ${siteConfig.name}`,
      description: product.description,
      url,
      type: "website",
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.description,
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <ProductJsonLd
        name={product.name}
        description={product.description}
        price={product.price}
        image={`${siteConfig.url}${siteConfig.ogImage}`}
        slug={product.slug}
        inStock={product.inStock}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Loja", url: "/loja" },
          { name: product.name, url: `/loja/${product.slug}` },
        ]}
      />
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-primary-600">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/loja" className="hover:text-primary-600">
              Loja
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Detail */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Image Placeholder */}
            <div className="bg-gray-100 rounded-2xl aspect-square flex items-center justify-center">
              <div className="text-center text-gray-400">
                <Package className="w-16 h-16 mx-auto mb-2" />
                <p className="text-sm">Imagem do Produto</p>
              </div>
            </div>

            {/* Details */}
            <div>
              <span className="text-sm font-medium text-accent-500 uppercase tracking-wide">
                {product.category}
              </span>
              <h1 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
                {product.name}
              </h1>
              <p className="text-4xl font-bold text-primary-600 mb-6">
                {formatPrice(product.price)}
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {product.description}
              </p>

              <div className="space-y-3 mb-8">
                {product.material && (
                  <div className="flex items-center gap-3 text-sm text-gray-700">
                    <Layers className="w-5 h-5 text-primary-500" />
                    <span>
                      <strong>Material:</strong> {product.material}
                    </span>
                  </div>
                )}
                {product.dimensions && (
                  <div className="flex items-center gap-3 text-sm text-gray-700">
                    <Ruler className="w-5 h-5 text-primary-500" />
                    <span>
                      <strong>Dimensoes:</strong> {product.dimensions}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-sm">
                  <Package className="w-5 h-5 text-primary-500" />
                  <span
                    className={
                      product.inStock
                        ? "text-green-600 font-medium"
                        : "text-red-500 font-medium"
                    }
                  >
                    {product.inStock ? "Em estoque" : "Fora de estoque"}
                  </span>
                </div>
              </div>

              {product.inStock && <AddToCartButton product={product} />}

              {!product.inStock && (
                <button
                  disabled
                  className="w-full bg-gray-300 text-gray-500 font-semibold py-3 px-6 rounded-lg cursor-not-allowed"
                >
                  Indisponivel
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <SectionTitle
              title="Produtos Relacionados"
              subtitle="Voce tambem pode gostar"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              {relatedProducts.map((p) => (
                <Link
                  key={p.id}
                  href={`/loja/${p.slug}`}
                  className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow block"
                >
                  <div className="bg-gray-100 rounded-xl aspect-square flex items-center justify-center mb-4">
                    <Package className="w-10 h-10 text-gray-300" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">
                    {p.name}
                  </h3>
                  <p className="text-primary-600 font-bold">
                    {formatPrice(p.price)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
