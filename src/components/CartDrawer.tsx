"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CartItemRow } from "@/components/CartItemRow";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const { items, total, cartDrawerOpen, closeCartDrawer } = useCart();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cartDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCartDrawer();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [cartDrawerOpen, closeCartDrawer]);

  if (!cartDrawerOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/50 transition-opacity duration-300"
        aria-hidden="true"
        onClick={closeCartDrawer}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-label="Carrinho de compras"
        className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-soft-lg transition-transform duration-300 ease-out sm:max-w-sm"
        className="animate-[slideInRight_0.3s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4">
          <h2 className="text-lg font-bold text-gray-900">Carrinho</h2>
          <button
            type="button"
            onClick={closeCartDrawer}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-gray-200"
            aria-label="Fechar carrinho"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {items.length === 0 ? (
            <p className="py-8 text-center text-gray-500">Seu carrinho está vazio.</p>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <CartItemRow key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
        {items.length > 0 && (
          <div className="border-t border-gray-100 bg-gray-50 px-4 py-4">
            <div className="mb-3 flex items-center justify-between text-lg font-bold text-gray-900">
              <span>Total</span>
              <span className="text-primary-600">{formatPrice(total)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCartDrawer}
              className="block w-full rounded-xl bg-primary-500 py-3.5 text-center font-semibold text-white shadow-soft transition hover:bg-primary-600"
            >
              Ir para checkout
            </Link>
            <button
              type="button"
              onClick={closeCartDrawer}
              className="mt-2 block w-full rounded-xl border border-gray-300 py-2.5 text-center text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Continuar comprando
            </button>
          </div>
        )}
      </div>
    </>
  );
}
