import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { findOrCreateCustomer, updateCustomerStats } from "@/services/crm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    const orders = await prisma.order.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(orders);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao listar pedidos" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      customerName,
      customerPhone,
      customerAddress,
      items,
      total,
      notes,
      couponCode,
      discountApplied,
    } = body;
    if (!customerName || !customerPhone || !items || total == null) {
      return NextResponse.json(
        { error: "Nome, telefone, itens e total são obrigatórios" },
        { status: 400 }
      );
    }

    const customer = await findOrCreateCustomer({
      name: customerName.trim(),
      phone: customerPhone,
    });

    const order = await prisma.order.create({
      data: {
        customerName: customerName.trim(),
        customerPhone: customer.phone,
        customerId: customer.id,
        customerAddress: customerAddress ?? null,
        items: typeof items === "string" ? items : JSON.stringify(items),
        total: Number(total),
        notes: notes ?? null,
        couponCode: couponCode ?? null,
        discountApplied: discountApplied != null ? Number(discountApplied) : 0,
      },
    });

    if (couponCode?.trim()) {
      await prisma.coupon.updateMany({
        where: { code: String(couponCode).trim().toUpperCase() },
        data: { uses: { increment: 1 } },
      });
    }

    await updateCustomerStats(customer.id);

    return NextResponse.json(order);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao criar pedido" },
      { status: 500 }
    );
  }
}
