import { prisma } from "@/lib/prisma";
import {
  calculateAverageTicket,
  suggestStatus,
  type CustomerStatus,
} from "@/lib/crm";

const normalizePhone = (phone: string) => phone.replace(/\D/g, "").trim();

export async function findOrCreateCustomer(params: {
  name: string;
  phone: string;
}) {
  const phone = normalizePhone(params.phone);
  let customer = await prisma.customer.findUnique({ where: { phone } });
  if (customer) {
    await prisma.customer.update({
      where: { id: customer.id },
      data: { name: params.name },
    });
    customer = await prisma.customer.findUnique({ where: { id: customer.id } })!;
    return customer!;
  }
  customer = await prisma.customer.create({
    data: {
      name: params.name,
      phone,
    },
  });
  return customer;
}

export async function updateCustomerStats(customerId: string) {
  const orders = await prisma.order.findMany({
    where: { customerId },
    orderBy: { createdAt: "asc" },
  });
  if (orders.length === 0) return;

  const totalOrders = orders.length;
  const totalSpent = orders.reduce((s, o) => s + o.total, 0);
  const averageTicket = calculateAverageTicket(totalSpent, totalOrders);
  const lastOrder = orders[orders.length - 1];
  const lastOrderAt = lastOrder.createdAt;

  const newStatus = suggestStatus({
    totalOrders,
    lastOrderAt,
    orders: orders.map((o) => ({ createdAt: o.createdAt })),
  });

  await prisma.customer.update({
    where: { id: customerId },
    data: {
      totalOrders,
      totalSpent,
      averageTicket,
      lastOrderAt,
      status: newStatus,
    },
  });
}

export async function getCustomers(filters?: {
  status?: CustomerStatus | null;
  search?: string;
}) {
  const where: Record<string, unknown> = {};
  if (filters?.status) where.status = filters.status;
  if (filters?.search?.trim()) {
    const q = filters.search.trim();
    where.OR = [
      { name: { contains: q } },
      { phone: { contains: q } },
    ];
  }
  return prisma.customer.findMany({
    where,
    orderBy: { lastOrderAt: "desc" },
    include: { _count: { select: { orders: true } } },
  });
}
