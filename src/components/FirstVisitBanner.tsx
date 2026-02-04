"use client";

import { useState, useEffect } from "react";
import { Tag, X } from "lucide-react";

const STORAGE_KEY = "restaurante_first_visit";

export function FirstVisitBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = localStorage.getItem(STORAGE_KEY);
    if (!seen) setShow(true);
  }, []);

  function dismiss() {
    setShow(false);
    if (typeof window !== "undefined") localStorage.setItem(STORAGE_KEY, "1");
  }

  if (!show) return null;

  return (
    <div className="relative rounded-2xl border border-primary-200 bg-gradient-to-r from-primary-50 to-orange-50 p-4 shadow-soft">
      <button
        type="button"
        onClick={dismiss}
        className="absolute right-2 top-2 rounded-full p-1 text-gray-500 hover:bg-white/80"
        aria-label="Fechar"
      >
        <X className="h-4 w-4" />
      </button>
      <div className="flex items-center gap-2 text-primary-800">
        <Tag className="h-5 w-5" />
        <span className="text-sm font-semibold">
          <span className="rounded bg-amber-400/80 px-1.5 py-0.5 text-xs font-bold text-amber-900">Só hoje</span>{" "}
          10% OFF na sua primeira compra! Use o cupom PRIMEIRA.
        </span>
      </div>
    </div>
  );
}
