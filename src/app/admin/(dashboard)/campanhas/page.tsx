"use client";

import { useEffect, useState } from "react";
import { Send, Loader2, Users } from "lucide-react";

type Customer = { id: string; name: string; phone: string; status: string };

export default function AdminCampanhasPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [message, setMessage] = useState("");
  const [segment, setSegment] = useState<string>("all");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(0);

  useEffect(() => {
    fetch("/api/customers")
      .then((r) => r.json())
      .then((data) => setCustomers(Array.isArray(data) ? data : []))
      .catch(console.error);
  }, []);

  const filtered =
    segment === "all"
      ? customers
      : customers.filter((c) => c.status === segment);

  async function handleSend() {
    if (!message.trim() || filtered.length === 0) return;
    setSending(true);
    let count = 0;
    for (const c of filtered) {
      try {
        const res = await fetch("/api/whatsapp/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            phone: c.phone,
            text: message.trim().replace(/\{\{nome\}\}/g, c.name),
          }),
        });
        if (res.ok) count++;
      } catch {
        // skip
      }
    }
    setSent(count);
    setSending(false);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Campanhas</h1>
      <p className="mt-1 text-gray-600">
        Envie mensagens em massa pelo WhatsApp. Use {"{{nome}}"} para personalizar.
      </p>

      <div className="mt-6 rounded-2xl border bg-white p-6 shadow-soft">
        <label className="block text-sm font-medium text-gray-700">
          Segmentação
        </label>
        <select
          value={segment}
          onChange={(e) => setSegment(e.target.value)}
          className="mt-1 rounded-xl border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none"
        >
          <option value="all">Todos os clientes</option>
          <option value="active">Ativos</option>
          <option value="inactive">Inativos</option>
          <option value="vip">VIP</option>
          <option value="sundayRegular">Domingueiros</option>
        </select>
        <p className="mt-2 text-sm text-gray-500">
          <Users className="inline h-4 w-4" /> {filtered.length} cliente(s) na lista
        </p>

        <label className="mt-4 block text-sm font-medium text-gray-700">
          Mensagem
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          placeholder="Ex: Oi {{nome}}, temos uma promoção especial esta semana!"
          className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 focus:outline-none"
        />

        <button
          type="button"
          onClick={handleSend}
          disabled={sending || !message.trim() || filtered.length === 0}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary-500 px-6 py-2.5 font-medium text-white hover:bg-primary-600 disabled:opacity-50"
        >
          {sending ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Enviando...
            </>
          ) : (
            <>
              <Send className="h-5 w-5" />
              Enviar para {filtered.length} cliente(s)
            </>
          )}
        </button>
        {sent > 0 && !sending && (
          <p className="mt-2 text-sm text-green-600">{sent} mensagem(ns) enviada(s).</p>
        )}
      </div>
    </div>
  );
}
