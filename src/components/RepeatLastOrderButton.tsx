"use client";

import { useState, useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import type { CartItem } from "@/lib/utils";

const STORAGE_KEY = "restaurante_last_order";

export function saveLastOrder(items: CartItem[]) {
  if (typeof window === "undefined" || items.length === 0) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function RepeatLastOrderButton() {
  const [lastOrder, setLastOrder] = useState<CartItem[] | null>(null);
  const { addItem, openCartDrawer } = useCart();
  const { toast } = useToast();

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) setLastOrder(parsed);
    } catch {
      // ignore
    }
  }, []);

  function handleRepeat() {
    if (!lastOrder?.length) return;
    lastOrder.forEach((item) => {
      addItem(
        { id: item.id, name: item.name, price: item.price, image: item.image },
        item.quantity
      );
    });
    toast("Último pedido adicionado ao carrinho 🍲");
    openCartDrawer();
  }

  if (!lastOrder?.length) return null;

  return (
    <button
      type="button"
      onClick={handleRepeat}
      className="flex w-full items-center justify-center gap-2 rounded-xl border border-primary-200 bg-white py-2.5 text-sm font-medium text-primary-700 shadow-soft transition hover:bg-primary-50"
    >
      <RotateCcw className="h-4 w-4" />
      Repetir último pedido
    </button>
  );
}
