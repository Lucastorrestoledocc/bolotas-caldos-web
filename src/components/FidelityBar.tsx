"use client";

import { useState, useEffect } from "react";
import { Gift } from "lucide-react";

const ORDERS_FOR_REWARD = 5;
const STORAGE_KEY = "restaurante_fidelity_count";

export function FidelityBar() {
  const [mounted, setMounted] = useState(false);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    setCurrent(Math.min(ORDERS_FOR_REWARD, parseInt(raw || "0", 10) || 0));
    setMounted(true);
  }, []);
  const remaining = Math.max(0, ORDERS_FOR_REWARD - current);
  const percent = (current / ORDERS_FOR_REWARD) * 100;

  if (!mounted || remaining <= 0) return null;

  return (
    <div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-4 shadow-soft">
      <div className="flex items-center gap-2 text-amber-800">
        <Gift className="h-5 w-5" />
        <span className="text-sm font-semibold">
          Faltam {remaining} pedido{remaining !== 1 ? "s" : ""} para ganhar 1 caldo grátis 🎁
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-amber-200">
        <div
          className="h-full rounded-full bg-amber-500 transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export function setFidelityCountAfterOrder() {
  if (typeof window === "undefined") return;
  const raw = localStorage.getItem(STORAGE_KEY);
  const n = parseInt(raw || "0", 10) || 0;
  localStorage.setItem(STORAGE_KEY, String(Math.min(ORDERS_FOR_REWARD, n + 1)));
}
