import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }
    const coupons = await prisma.coupon.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(coupons);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao listar cupons" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }
    const body = await request.json();
    const { code, discount, type, expiresAt, maxUses } = body;
    if (!code || discount == null) {
      return NextResponse.json(
        { error: "Código e desconto são obrigatórios" },
        { status: 400 }
      );
    }
    const coupon = await prisma.coupon.create({
      data: {
        code: String(code).trim().toUpperCase(),
        discount: Number(discount),
        type: type || "percent",
        expiresAt: expiresAt ? new Date(expiresAt) : null,
        maxUses: maxUses != null ? Number(maxUses) : null,
      },
    });
    return NextResponse.json(coupon);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao criar cupom" },
      { status: 500 }
    );
  }
}
