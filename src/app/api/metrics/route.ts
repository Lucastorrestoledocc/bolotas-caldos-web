import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const orders = await prisma.order.findMany({
      where: { status: { not: "cancelled" } },
      orderBy: { createdAt: "asc" },
    });

    const byDay: Record<string, { total: number; count: number }> = {};
    orders.forEach((o) => {
      const day = new Date(o.createdAt).toISOString().slice(0, 10);
      if (!byDay[day]) byDay[day] = { total: 0, count: 0 };
      byDay[day].total += o.total;
      byDay[day].count += 1;
    });

    const salesPerDay = Object.entries(byDay)
      .map(([date, v]) => ({ date, total: v.total, count: v.count }))
      .sort((a, b) => a.date.localeCompare(b.date));

    const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
    const avgTicket = orders.length
      ? Math.round((totalRevenue / orders.length) * 100) / 100
      : 0;

    const last7Days = new Date();
    last7Days.setDate(last7Days.getDate() - 7);
    const activeCustomers = await prisma.customer.count({
      where: { lastOrderAt: { gte: last7Days } },
    });

    return NextResponse.json({
      salesPerDay,
      totalOrders: orders.length,
      totalRevenue,
      averageTicket: avgTicket,
      activeCustomersLast7Days: activeCustomers,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao buscar métricas" },
      { status: 500 }
    );
  }
}
