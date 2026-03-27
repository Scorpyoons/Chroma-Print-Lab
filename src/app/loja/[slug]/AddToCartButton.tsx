"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/components/CartProvider";

import type { Product } from "@/data/products";

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0] || "",
      quantity: 1,
    });
  };

  return (
    <button
      onClick={handleAddToCart}
      className="w-full flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
    >
      <ShoppingCart className="w-5 h-5" />
      Adicionar ao Carrinho
    </button>
  );
}
