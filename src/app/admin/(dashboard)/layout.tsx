import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import Link from "next/link";
import { LayoutDashboard, Package, FolderTree, Users, Megaphone, BarChart3, Ticket } from "lucide-react";
import { AdminLogout } from "../AdminLogout";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-gray-50">
      <aside className="fixed left-0 top-0 z-40 h-full w-56 border-r border-gray-200 bg-white">
        <div className="flex h-14 items-center border-b border-gray-200 px-4">
          <span className="font-semibold text-gray-800">Admin</span>
        </div>
        <nav className="flex flex-col gap-1 p-2">
          <Link
            href="/admin"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
          >
            <LayoutDashboard className="h-5 w-5" />
            Dashboard
          </Link>
          <Link
            href="/admin/products"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
          >
            <Package className="h-5 w-5" />
            Produtos
          </Link>
          <Link
            href="/admin/categories"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
          >
            <FolderTree className="h-5 w-5" />
            Categorias
          </Link>
          <Link
            href="/admin/clientes"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
          >
            <Users className="h-5 w-5" />
            Clientes
          </Link>
          <Link
            href="/admin/campanhas"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
          >
            <Megaphone className="h-5 w-5" />
            Campanhas
          </Link>
          <Link
            href="/admin/metricas"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
          >
            <BarChart3 className="h-5 w-5" />
            Métricas
          </Link>
          <Link
            href="/admin/cupons"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-100"
          >
            <Ticket className="h-5 w-5" />
            Cupons
          </Link>
          <AdminLogout />
        </nav>
      </aside>
      <main className="pl-56">
        <div className="min-h-screen p-6">{children}</div>
      </main>
    </div>
  );
}
