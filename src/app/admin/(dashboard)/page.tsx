import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { Package, FolderTree, ShoppingBag } from "lucide-react";
import { OrderStatusSelect } from "@/components/OrderStatusSelect";

export default async function AdminDashboardPage() {
  const [ordersCount, productsCount, categoriesCount, recentOrders] =
    await Promise.all([
      prisma.order.count(),
      prisma.product.count(),
      prisma.category.count(),
      prisma.order.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
      }),
    ]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      <p className="mt-1 text-gray-600">Visão geral do restaurante</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border bg-white p-5 shadow-soft">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-600">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Pedidos</p>
              <p className="text-xl font-bold text-gray-900">{ordersCount}</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border bg-white p-5 shadow-soft">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-100 text-accent-500">
              <Package className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Produtos</p>
              <p className="text-xl font-bold text-gray-900">{productsCount}</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl border bg-white p-5 shadow-soft">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <FolderTree className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Categorias</p>
              <p className="text-xl font-bold text-gray-900">{categoriesCount}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">Últimos pedidos</h2>
        <div className="mt-4 overflow-hidden rounded-2xl border bg-white shadow-soft">
          {recentOrders.length === 0 ? (
            <p className="p-6 text-center text-gray-500">Nenhum pedido ainda.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 font-medium text-gray-700">Cliente</th>
                    <th className="px-4 py-3 font-medium text-gray-700">Telefone</th>
                    <th className="px-4 py-3 font-medium text-gray-700">Total</th>
                    <th className="px-4 py-3 font-medium text-gray-700">Status</th>
                    <th className="px-4 py-3 font-medium text-gray-700">Data</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b last:border-0">
                      <td className="px-4 py-3 text-gray-900">{order.customerName}</td>
                      <td className="px-4 py-3 text-gray-600">{order.customerPhone}</td>
                      <td className="px-4 py-3 font-medium text-primary-600">
                        {formatPrice(order.total)}
                      </td>
                      <td className="px-4 py-3">
                        <OrderStatusSelect
                          orderId={order.id}
                          currentStatus={order.status}
                        />
                      </td>
                      <td className="px-4 py-3 text-gray-500">
                        {new Date(order.createdAt).toLocaleString("pt-BR")}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
