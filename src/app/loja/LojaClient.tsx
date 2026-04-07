"use client";

import { useState } from "react";
import { Search, ShoppingCart } from "lucide-react";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/components/CartProvider";
import SectionTitle from "@/components/SectionTitle";

export default function LojaClient() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [searchText, setSearchText] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { getItemCount } = useCart();
  const totalItems = getItemCount();

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "Todos" || product.category === activeCategory;
    const matchesSearch =
      searchText === "" ||
      product.name.toLowerCase().includes(searchText.toLowerCase()) ||
      product.description.toLowerCase().includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-primary-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Loja</h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Produtos impressos em 3D prontos para compra.
          </p>
        </div>
      </section>

      {/* Filter Bar + Products */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          {/* Top bar: title + cart button */}
          <div className="flex items-center justify-between mb-8">
            <SectionTitle
              title="Nossos Produtos"
              subtitle="Encontre pecas e acessorios impressos em 3D"
            />
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label={`Abrir carrinho com ${totalItems} ${
                totalItems === 1 ? "item" : "itens"
              }`}
              className="relative bg-primary-600 hover:bg-primary-700 text-white p-3 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2"
            >
              <ShoppingCart className="w-6 h-6" aria-hidden="true" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>

          {/* Filter bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filtrar por categoria"
            >
              <button
                onClick={() => setActiveCategory("Todos")}
                aria-pressed={activeCategory === "Todos"}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === "Todos"
                    ? "bg-primary-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Todos
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  aria-pressed={activeCategory === cat}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === cat
                      ? "bg-primary-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative md:ml-auto">
              <label htmlFor="product-search" className="sr-only">
                Buscar produtos
              </label>
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                aria-hidden="true"
              />
              <input
                id="product-search"
                type="search"
                placeholder="Buscar produtos..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 w-full md:w-64"
              />
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-500 mb-4">
                Nenhum produto encontrado para a sua busca.
              </p>
              <button
                onClick={() => {
                  setSearchText("");
                  setActiveCategory("Todos");
                }}
                className="text-primary-600 hover:text-primary-700 font-medium text-sm"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
