"use client";

import Image from "next/image";
import { Plus, Minus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import type { CartItem } from "@/lib/utils";

export function CartItemRow({ item }: { item: CartItem }) {
  const { setQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-3 rounded-xl border bg-white p-3 shadow-soft">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-100">
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="64px"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-2xl text-gray-400">
            🍽️
          </div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-medium text-gray-900 truncate">{item.name}</p>
        <p className="text-sm text-primary-600 font-semibold">
          {formatPrice(item.price * item.quantity)}
        </p>
        <div className="mt-1 flex items-center gap-1">
          <button
            type="button"
            onClick={() => setQuantity(item.id, item.quantity - 1)}
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[1.5rem] text-center text-sm font-medium">
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity(item.id, item.quantity + 1)}
            className="flex h-7 w-7 items-center justify-center rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            className="ml-2 flex h-7 w-7 items-center justify-center rounded-lg text-red-600 hover:bg-red-50"
            aria-label="Remover"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
