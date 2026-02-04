"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { CartItemRow } from "@/components/CartItemRow";
import { formatPrice, buildWhatsAppConfirmMessage } from "@/lib/utils";
import { saveLastOrder } from "@/components/RepeatLastOrderButton";
import { setFidelityCountAfterOrder } from "@/components/FidelityBar";
import { MessageCircle, Loader2 } from "lucide-react";

const WHATSAPP_NUMBER = "5511999999999"; // Trocar pelo número real

function CheckoutSuccess({
  successOrder,
  whatsappNumber,
}: {
  successOrder: { items: { id: string; name: string; price: number; quantity: number }[]; total: number; address: string; notes: string };
  whatsappNumber: string;
}) {
  const message = buildWhatsAppConfirmMessage(
    successOrder.items,
    successOrder.total,
    successOrder.address || undefined,
    successOrder.notes || undefined
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    const t = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(t);
          if (typeof window !== "undefined") window.location.href = whatsappUrl;
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [whatsappUrl]);

  return (
    <div className="mx-auto max-w-lg px-4 py-12 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600 shadow-soft">
        <MessageCircle className="h-8 w-8" />
      </div>
      <h2 className="mt-4 text-xl font-semibold text-gray-900">
        Pedido registrado!
      </h2>
      <p className="mt-2 text-gray-600">
        Redirecionando para o WhatsApp para você confirmar o pedido...
      </p>
      {countdown > 0 && (
        <p className="mt-2 text-sm font-medium text-primary-600">
          Abrindo em {countdown}s
        </p>
      )}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-500 px-6 py-3.5 font-semibold text-white shadow-soft transition hover:bg-green-600"
      >
        Abrir WhatsApp agora
      </a>
      <Link
        href="/menu"
        className="mt-4 block text-primary-600 font-medium hover:underline"
      >
        Voltar ao cardápio
      </Link>
    </div>
  );
}

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [successOrder, setSuccessOrder] = useState<{ items: typeof items; total: number; address: string; notes: string } | null>(null);
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponValidated, setCouponValidated] = useState(false);
  const [validatingCoupon, setValidatingCoupon] = useState(false);

  const totalWithDiscount = Math.max(0, total - couponDiscount);
  const canSend = name.trim() && phone.trim() && items.length > 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSend) return;
    setSaving(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name.trim(),
          customerPhone: phone.replace(/\D/g, ""),
          customerAddress: address.trim() || null,
          items: items.map((i) => ({
            productId: i.id,
            name: i.name,
            quantity: i.quantity,
            price: i.price,
          })),
          total: totalWithDiscount,
          notes: notes.trim() || null,
          couponCode: couponValidated && couponCode.trim() ? couponCode.trim().toUpperCase() : null,
          discountApplied: couponDiscount,
        }),
      });
      const data = await res.json();
      if (data.id) {
        setSuccessOrder({ items: [...items], total: totalWithDiscount, address, notes });
        setOrderId(data.id);
        saveLastOrder(items);
        setFidelityCountAfterOrder();
        clearCart();
      } else {
        alert(data.error || "Erro ao registrar pedido.");
      }
    } catch {
      alert("Erro ao enviar pedido. Tente de novo.");
    } finally {
      setSaving(false);
    }
  }

  if (items.length === 0 && !orderId) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h2 className="text-xl font-semibold text-gray-900">Nada no carrinho</h2>
        <p className="mt-2 text-gray-600">Adicione itens e volte ao checkout.</p>
        <Link
          href="/menu"
          className="mt-4 inline-block text-primary-600 font-medium hover:underline"
        >
          Ver cardápio
        </Link>
      </div>
    );
  }

  if (orderId && successOrder) {
    return (
      <CheckoutSuccess
        successOrder={successOrder}
        whatsappNumber={WHATSAPP_NUMBER}
      />
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
      <p className="mt-1 text-gray-600">
        Preencha seus dados e envie o pedido pelo WhatsApp.
      </p>

      <div className="mt-6 space-y-3">
        {items.map((item) => (
          <CartItemRow key={item.id} item={item} />
        ))}
      </div>
      <div className="mt-4 space-y-1 text-right">
        {couponDiscount > 0 && (
          <p className="text-sm text-green-600">
            Cupom aplicado: -{formatPrice(couponDiscount)}
          </p>
        )}
        <p className="text-lg font-bold text-primary-600">
          {formatPrice(totalWithDiscount)}
        </p>
      </div>

      <div className="mt-4 flex gap-2">
        <input
          type="text"
          value={couponCode}
          onChange={(e) => {
            setCouponCode(e.target.value.toUpperCase());
            setCouponValidated(false);
            setCouponDiscount(0);
          }}
          placeholder="Cupom"
          className="rounded-xl border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none"
          disabled={couponValidated}
        />
        <button
          type="button"
          onClick={async () => {
            if (!couponCode.trim()) return;
            setValidatingCoupon(true);
            try {
              const res = await fetch("/api/coupons/validate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ code: couponCode.trim(), total }),
              });
              const data = await res.json();
              if (data.valid) {
                setCouponDiscount(data.discount);
                setCouponValidated(true);
              } else {
                alert(data.error || "Cupom inválido");
              }
            } catch {
              alert("Erro ao validar cupom.");
            } finally {
              setValidatingCoupon(false);
            }
          }}
          disabled={validatingCoupon || !couponCode.trim() || couponValidated}
          className="rounded-xl border border-primary-500 bg-white px-4 py-2 text-sm font-medium text-primary-600 shadow-soft hover:bg-primary-50 disabled:opacity-50"
        >
          {validatingCoupon ? "..." : couponValidated ? "Aplicado" : "Aplicar"}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Nome *
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2.5 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
            placeholder="Seu nome"
            required
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
            WhatsApp *
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2.5 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
            placeholder="(11) 99999-9999"
            required
          />
        </div>
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-gray-700">
            Endereço de entrega
          </label>
          <input
            id="address"
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2.5 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
            placeholder="Rua, número, bairro"
          />
        </div>
        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
            Observações
          </label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2.5 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
            placeholder="Ex: sem cebola, ponto da carne..."
          />
        </div>
        <button
          type="submit"
          disabled={!canSend || saving}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-500 py-3.5 font-semibold text-white shadow-soft transition hover:bg-primary-600 hover:shadow-soft-lg disabled:opacity-50 active:scale-[0.99]"
        >
          {saving ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Salvando...
            </>
          ) : (
            <>
              Registrar pedido e abrir WhatsApp
              <MessageCircle className="h-5 w-5" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
