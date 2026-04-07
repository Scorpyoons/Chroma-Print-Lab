"use client";

import Link from "next/link";
import { Box, ShoppingCart } from "lucide-react";
import { useCart } from "./CartProvider";
import { formatPrice } from "@/lib/utils";

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: string;
  material: string;
  images: string[];
  inStock: boolean;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  const formattedPrice = formatPrice(product.price);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images[0] ?? "",
    });
  };

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg">
      {/* Image placeholder */}
      <div className="relative aspect-square overflow-hidden bg-gray-100" role="img" aria-label={`Imagem de ${product.name}`}>
        <div className="flex h-full w-full items-center justify-center transition-transform duration-300 group-hover:scale-110">
          <Box className="h-16 w-16 text-gray-300" aria-hidden="true" />
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-gray-900">
              Esgotado
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Material tag */}
        <span className="inline-block rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-medium text-primary-700">
          {product.material}
        </span>

        <h3 className="mt-2 text-base font-semibold text-gray-900">
          {product.name}
        </h3>

        <p className="mt-1 text-sm text-gray-500 line-clamp-2">
          {product.description}
        </p>

        <p className="mt-3 text-lg font-bold text-primary-600">
          {formattedPrice}
        </p>

        {/* Actions */}
        <div className="mt-4 flex gap-2">
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingCart className="h-4 w-4" />
            Adicionar ao Carrinho
          </button>
          <Link
            href={`/loja/${product.slug}`}
            className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            Ver Detalhes
          </Link>
        </div>
      </div>
    </div>
  );
}
