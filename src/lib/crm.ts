/**
 * CRM helpers: cálculos de ticket médio, frequência e classificação de clientes.
 */

export type CustomerStatus = "active" | "inactive" | "vip" | "sundayRegular";

export function calculateAverageTicket(totalSpent: number, totalOrders: number): number {
  if (totalOrders <= 0) return 0;
  return Math.round((totalSpent / totalOrders) * 100) / 100;
}

export function getDaysSinceLastOrder(lastOrderAt: Date | null): number | null {
  if (!lastOrderAt) return null;
  const now = new Date();
  const diff = now.getTime() - new Date(lastOrderAt).getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function isSundayRegular(orders: { createdAt: Date }[]): boolean {
  const sundayOrders = orders.filter((o) => new Date(o.createdAt).getDay() === 0);
  return sundayOrders.length >= 2; // pelo menos 2 pedidos em domingos
}

export function suggestStatus(params: {
  totalOrders: number;
  lastOrderAt: Date | null;
  orders: { createdAt: Date }[];
}): CustomerStatus {
  const { totalOrders, lastOrderAt, orders } = params;
  const daysSince = getDaysSinceLastOrder(lastOrderAt);

  if (totalOrders >= 10) return "vip";
  if (isSundayRegular(orders)) return "sundayRegular";
  if (daysSince !== null && daysSince > 7) return "inactive";
  return "active";
}
