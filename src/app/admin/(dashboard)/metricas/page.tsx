"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { formatPrice } from "@/lib/utils";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { TrendingUp, ShoppingBag, DollarSign, Users } from "lucide-react";

type Metrics = {
  salesPerDay: { date: string; total: number; count: number }[];
  totalOrders: number;
  totalRevenue: number;
  averageTicket: number;
  activeCustomersLast7Days: number;
};

export default function AdminMetricasPage() {
  const [metrics, setMetrics] = useState<Metrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/metrics")
      .then((r) => r.json())
      .then(setMetrics)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  if (!metrics) {
    return <p className="text-gray-500">Erro ao carregar métricas.</p>;
  }

  const chartData = metrics.salesPerDay.map((d) => ({
    ...d,
    dateShort: new Date(d.date).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
    }),
  }));

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Métricas</h1>
      <p className="mt-1 text-gray-600">Vendas, pedidos e clientes ativos.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border bg-white p-5 shadow-soft">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-600">
              <DollarSign className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Receita total</p>
              <p className="text-xl font-bold text-gray-900">
                {formatPrice(metrics.totalRevenue)}
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border bg-white p-5 shadow-soft">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-100 text-accent-500">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total de pedidos</p>
              <p className="text-xl font-bold text-gray-900">{metrics.totalOrders}</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border bg-white p-5 shadow-soft">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Ticket médio</p>
              <p className="text-xl font-bold text-gray-900">
                {formatPrice(metrics.averageTicket)}
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border bg-white p-5 shadow-soft">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-600">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Clientes ativos (7 dias)</p>
              <p className="text-xl font-bold text-gray-900">
                {metrics.activeCustomersLast7Days}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border bg-white p-6 shadow-soft">
        <h2 className="text-lg font-semibold text-gray-900">Vendas por dia</h2>
        <div className="mt-4 h-80">
          {chartData.length === 0 ? (
            <p className="flex h-full items-center justify-center text-gray-500">
              Sem dados de vendas ainda.
            </p>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="dateShort" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `R$ ${v}`} />
                <Tooltip
                  formatter={(value: number) => [formatPrice(value), "Total"]}
                  labelFormatter={(_, payload) =>
                    payload[0]?.payload?.date
                      ? new Date(payload[0].payload.date).toLocaleDateString("pt-BR")
                      : ""
                  }
                />
                <Bar dataKey="total" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
