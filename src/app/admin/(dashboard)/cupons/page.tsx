"use client";

import { useEffect, useState } from "react";
import { Plus, Loader2 } from "lucide-react";

type Coupon = {
  id: string;
  code: string;
  discount: number;
  type: string;
  expiresAt: string | null;
  uses: number;
  maxUses: number | null;
};

export default function AdminCuponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({
    code: "",
    discount: "",
    type: "percent",
    expiresAt: "",
    maxUses: "",
  });
  const [saving, setSaving] = useState(false);

  function load() {
    fetch("/api/coupons")
      .then((r) => r.json())
      .then((data) => setCoupons(Array.isArray(data) ? data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }

  useEffect(() => load(), []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await fetch("/api/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: form.code.trim(),
          discount: Number(form.discount),
          type: form.type,
          expiresAt: form.expiresAt || null,
          maxUses: form.maxUses ? Number(form.maxUses) : null,
        }),
      });
      setModal(false);
      setForm({ code: "", discount: "", type: "percent", expiresAt: "", maxUses: "" });
      load();
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Cupons</h1>
      <p className="mt-1 text-gray-600">Crie e gerencie cupons de desconto.</p>

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={() => setModal(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-4 py-2.5 font-medium text-white hover:bg-primary-600"
        >
          <Plus className="h-5 w-5" />
          Novo cupom
        </button>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border bg-white shadow-soft">
        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
          </div>
        ) : coupons.length === 0 ? (
          <p className="p-6 text-center text-gray-500">Nenhum cupom. Clique em Novo cupom.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-gray-50">
              <tr>
                <th className="px-4 py-3 font-medium text-gray-700">Código</th>
                <th className="px-4 py-3 font-medium text-gray-700">Desconto</th>
                <th className="px-4 py-3 font-medium text-gray-700">Tipo</th>
                <th className="px-4 py-3 font-medium text-gray-700">Usos</th>
                <th className="px-4 py-3 font-medium text-gray-700">Expira</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => (
                <tr key={c.id} className="border-b last:border-0">
                  <td className="px-4 py-3 font-mono font-medium">{c.code}</td>
                  <td className="px-4 py-3">
                    {c.type === "percent" ? `${c.discount}%` : `R$ ${c.discount}`}
                  </td>
                  <td className="px-4 py-3">{c.type}</td>
                  <td className="px-4 py-3">
                    {c.uses}{c.maxUses != null ? ` / ${c.maxUses}` : ""}
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    {c.expiresAt ? new Date(c.expiresAt).toLocaleDateString("pt-BR") : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-soft-lg">
            <h2 className="text-lg font-bold text-gray-900">Novo cupom</h2>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Código *</label>
                <input
                  type="text"
                  value={form.code}
                  onChange={(e) => setForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))}
                  className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Desconto *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.discount}
                  onChange={(e) => setForm((f) => ({ ...f, discount: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Tipo</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none"
                >
                  <option value="percent">Percentual (%)</option>
                  <option value="fixed">Valor fixo (R$)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Expira em</label>
                <input
                  type="datetime-local"
                  value={form.expiresAt}
                  onChange={(e) => setForm((f) => ({ ...f, expiresAt: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Máx. usos (vazio = ilimitado)</label>
                <input
                  type="number"
                  min="1"
                  value={form.maxUses}
                  onChange={(e) => setForm((f) => ({ ...f, maxUses: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-gray-300 px-4 py-2 focus:border-primary-500 focus:outline-none"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModal(false)}
                  className="flex-1 rounded-xl border border-gray-300 py-2.5 font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 rounded-xl bg-primary-500 py-2.5 font-medium text-white hover:bg-primary-600 disabled:opacity-50"
                >
                  {saving ? "Salvando..." : "Criar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
