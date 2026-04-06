"use client";

import { useState } from "react";
import { useCart } from "@/components/CartProvider";

interface AddToCartButtonProps {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
  stock: number;
}

export default function AddToCartButton({
  id,
  name,
  price,
  imageUrl,
  stock,
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({ id, name, price, imageUrl });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (stock <= 0) {
    return (
      <button
        disabled
        className="w-full rounded-xl bg-gray-300 px-6 py-4 text-lg font-semibold text-gray-500 cursor-not-allowed"
      >
        Out of Stock
      </button>
    );
  }

  return (
    <button
      onClick={handleAdd}
      className={`w-full rounded-xl px-6 py-4 text-lg font-semibold text-white transition-all ${
        added
          ? "bg-green-600 hover:bg-green-700"
          : "bg-brand-600 hover:bg-brand-700"
      }`}
    >
      {added ? "Added to Cart!" : "Add to Cart"}
    </button>
  );
}
