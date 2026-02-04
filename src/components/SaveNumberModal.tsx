"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

const STORAGE_KEY = "restaurante_save_number_modal";

export function SaveNumberModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const dismissed = sessionStorage.getItem(STORAGE_KEY);
    if (!dismissed) {
      const t = setTimeout(() => setOpen(true), 4000);
      return () => clearTimeout(t);
    }
  }, []);

  function dismiss() {
    setOpen(false);
    if (typeof window !== "undefined") sessionStorage.setItem(STORAGE_KEY, "1");
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <div className="absolute inset-0 bg-black/40" onClick={dismiss} aria-hidden />
      <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-soft-lg animate-[slideUp_0.3s_ease-out]">
        <button
          type="button"
          onClick={dismiss}
          className="absolute right-3 top-3 rounded-full p-1 text-gray-500 hover:bg-gray-100"
          aria-label="Fechar"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-3 text-primary-600">
          <MessageCircle className="h-10 w-10" />
          <div>
            <h3 className="font-semibold text-gray-900">Quer receber promoções?</h3>
            <p className="text-sm text-gray-600">
              Salve seu número e receba ofertas exclusivas no WhatsApp.
            </p>
          </div>
        </div>
        <p className="mt-3 text-xs text-gray-500">
          Ao finalizar um pedido, você já pode informar seu WhatsApp. Assim podemos te avisar das próximas promoções!
        </p>
        <button
          type="button"
          onClick={dismiss}
          className="mt-4 w-full rounded-xl bg-primary-500 py-2.5 font-medium text-white hover:bg-primary-600"
        >
          Entendi
        </button>
      </div>
    </div>
  );
}
