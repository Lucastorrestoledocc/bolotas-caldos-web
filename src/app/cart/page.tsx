"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { CartItemRow } from "@/components/CartItemRow";
import { formatPrice } from "@/lib/utils";
import { ShoppingBag } from "lucide-react";

export default function CartPage() {
  const { items, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary-100 text-primary-500">
          <ShoppingBag className="h-10 w-10" />
        </div>
        <h2 className="mt-4 text-xl font-semibold text-gray-900">
          Carrinho vazio
        </h2>
        <p className="mt-2 text-gray-600">
          Adicione itens no cardápio e volte aqui para finalizar.
        </p>
        <Link
          href="/menu"
          className="mt-6 inline-block rounded-2xl bg-primary-500 px-6 py-3 font-semibold text-white shadow-soft transition hover:bg-primary-600 hover:shadow-soft-lg"
        >
          Ver cardápio
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-2xl font-bold text-gray-900">Carrinho</h1>
      <p className="mt-1 text-gray-600">
        {items.length} {items.length === 1 ? "item" : "itens"}
      </p>

      <div className="mt-6 space-y-3">
        {items.map((item) => (
          <CartItemRow key={item.id} item={item} />
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-4 shadow-soft-lg">
        <div className="flex items-center justify-between text-lg font-bold text-gray-900">
          <span>Total</span>
          <span className="text-primary-600">{formatPrice(total)}</span>
        </div>
        <Link
          href="/checkout"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-500 py-3.5 font-semibold text-white shadow-soft transition hover:bg-primary-600 hover:shadow-soft-lg"
        >
          Ir para checkout
        </Link>
      </div>
    </div>
  );
}
