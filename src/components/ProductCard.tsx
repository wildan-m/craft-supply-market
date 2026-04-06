"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { formatCurrency } from "@/lib/types";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
  category: string;
  stock: number;
}

export default function ProductCard({
  id,
  name,
  price,
  imageUrl,
  category,
  stock,
}: ProductCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({ id, name, price, imageUrl });
  };

  return (
    <Link href={`/products/${id}`} className="group">
      <div className="card overflow-hidden transition-shadow hover:shadow-md">
        <div className="aspect-[4/3] overflow-hidden bg-gray-100">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-400">
              <svg
                className="h-16 w-16"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
        </div>
        <div className="p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-brand-600">
            {category}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-gray-900 group-hover:text-brand-700">
            {name}
          </h3>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xl font-bold text-gray-900">
              {formatCurrency(price)}
            </span>
            {stock > 0 ? (
              <button
                onClick={handleAddToCart}
                className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-brand-700"
              >
                Add to Cart
              </button>
            ) : (
              <span className="text-sm text-red-500 font-medium">
                Out of Stock
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
