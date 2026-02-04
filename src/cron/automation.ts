/**
 * Automações (cron): executar via npm run cron ou GET /api/cron/run
 * Usar node-cron se rodar em processo único; ou chamar /api/cron/run a cada 5–10 min.
 */

import { prisma } from "@/lib/prisma";
import { sendMessage } from "@/services/whatsapp";

const POST_SALE_MINUTES = 30;
const INACTIVE_DAYS = 7;
const FIDELITY_ORDER_COUNT = 5;

export async function runPostSale() {
  const since = new Date(Date.now() - POST_SALE_MINUTES * 60 * 1000);
  const until = new Date(Date.now() - (POST_SALE_MINUTES - 10) * 60 * 1000);
  const orders = await prisma.order.findMany({
    where: {
      createdAt: { gte: since, lte: until },
      status: { not: "cancelled" },
    },
  });

  const sent = await prisma.messageLog.findMany({
    where: { kind: "post_sale" },
    select: { orderId: true },
  });
  const sentIds = new Set(sent.map((s) => s.orderId).filter(Boolean));

  for (const order of orders) {
    if (sentIds.has(order.id)) continue;
    const text =
      "Oi! Seu pedido já chegou? Esperamos que tenha gostado! 🍽️ Qualquer coisa, estamos à disposição.";
    await sendMessage(order.customerPhone, text);
    await prisma.messageLog.create({
      data: {
        phone: order.customerPhone,
        message: text,
        status: "sent",
        kind: "post_sale",
        orderId: order.id,
      },
    });
    sentIds.add(order.id);
  }
}

export async function runInactiveCoupon() {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - INACTIVE_DAYS);
  const customers = await prisma.customer.findMany({
    where: {
      status: "inactive",
      lastOrderAt: { lte: cutoff },
    },
  });
  for (const c of customers) {
    await sendMessage(
      c.phone,
      `Oi ${c.name}, sentimos sua falta! Use o cupom *VOLTE10* para 10% de desconto no próximo pedido. Válido por 7 dias. 🍲`
    );
  }
}

export async function runSundayRegular() {
  const now = new Date();
  if (now.getDay() !== 0) return; // só domingo
  if (now.getHours() < 19) return; // após 19h

  const customers = await prisma.customer.findMany({
    where: { status: "sundayRegular" },
    include: { orders: { orderBy: { createdAt: "desc" }, take: 1 } },
  });

  for (const c of customers) {
    const lastOrder = c.orders[0];
    const lastSunday = lastOrder
      ? new Date(lastOrder.createdAt).toDateString()
      : "";
    const today = now.toDateString();
    if (lastSunday === today) continue; // já comprou hoje
    await sendMessage(
      c.phone,
      `Oi ${c.name}, hoje tem caldo fresquinho 🍲 Quer repetir o pedido?`
    );
  }
}

export async function runFidelityCoupon() {
  const customers = await prisma.customer.findMany({
    where: { totalOrders: { gte: FIDELITY_ORDER_COUNT } },
  });
  for (const c of customers) {
    const remainder = c.totalOrders % FIDELITY_ORDER_COUNT;
    if (remainder !== 0) continue;
    const milestone = `${c.id}:${c.totalOrders}`;
    const already = await prisma.messageLog.findFirst({
      where: { kind: "fidelity", message: milestone },
    });
    if (already) continue;
    await sendMessage(
      c.phone,
      `Parabéns ${c.name}! Você completou ${c.totalOrders} pedidos. Use o cupom *GRATIS* na próxima compra (válido 1x). 🎉`
    );
    await prisma.messageLog.create({
      data: {
        phone: c.phone,
        message: milestone,
        status: "sent",
        kind: "fidelity",
        orderId: null,
      },
    });
  }
}

export async function runAllAutomations() {
  await runPostSale();
  await runInactiveCoupon();
  await runSundayRegular();
  await runFidelityCoupon();
}
