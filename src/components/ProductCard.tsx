"use client";

import Image from "next/image";
import { Plus, Minus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { formatPrice } from "@/lib/utils";

type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image: string | null;
  available: boolean;
};

export function ProductCard({ product, showBadge = false }: { product: Product; showBadge?: boolean }) {
  const { addItem, items, setQuantity } = useCart();
  const { toast } = useToast();
  const cartItem = items.find((i) => i.id === product.id);
  const qty = cartItem?.quantity ?? 0;

  function handleAdd() {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast("Item adicionado 🍲");
  }

  return (
    <article
      className={`group animate-slide-up rounded-2xl border border-gray-100 bg-white p-4 shadow-soft transition-all duration-200 hover:shadow-soft-lg hover:-translate-y-0.5 sm:p-5 ${
        !product.available ? "opacity-60" : ""
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100">
        {showBadge && (
          <span className="absolute left-2 top-2 z-10 rounded-full bg-amber-500 px-2 py-0.5 text-xs font-bold text-white shadow">
            Mais pedido 🔥
          </span>
        )}
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 280px"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl text-gray-300">
            🍽️
          </div>
        )}
        {!product.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-xl">
            <span className="rounded-lg bg-gray-800 px-3 py-1 text-sm font-medium text-white">
              Indisponível
            </span>
          </div>
        )}
      </div>
      <div className="mt-3">
        <h3 className="font-semibold text-gray-900 line-clamp-1">{product.name}</h3>
        {product.description && (
          <p className="mt-0.5 text-sm text-gray-500 line-clamp-2">{product.description}</p>
        )}
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-primary-600">
            {formatPrice(product.price)}
          </span>
          {product.available && (
            <div className="flex items-center gap-1">
              {qty === 0 ? (
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-500 text-white shadow-soft transition hover:scale-110 hover:bg-primary-600 active:scale-95"
                  aria-label="Adicionar ao carrinho"
                >
                  <Plus className="h-5 w-5" />
                </button>
              ) : (
                <div className="flex items-center rounded-full border border-primary-200 bg-primary-50">
                  <button
                    type="button"
                    onClick={() => setQuantity(product.id, qty - 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-l-full text-primary-700 hover:bg-primary-100"
                    aria-label="Diminuir"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="min-w-[2rem] text-center text-sm font-medium">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(product.id, qty + 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-r-full text-primary-700 hover:bg-primary-100"
                    aria-label="Aumentar"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
