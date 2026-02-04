import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code, total } = body;
    if (!code || total == null) {
      return NextResponse.json(
        { error: "Código e total são obrigatórios" },
        { status: 400 }
      );
    }

    const coupon = await prisma.coupon.findUnique({
      where: { code: String(code).trim().toUpperCase() },
    });

    if (!coupon) {
      return NextResponse.json({ valid: false, error: "Cupom não encontrado" });
    }

    if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
      return NextResponse.json({ valid: false, error: "Cupom expirado" });
    }

    if (coupon.maxUses != null && coupon.uses >= coupon.maxUses) {
      return NextResponse.json({ valid: false, error: "Cupom esgotado" });
    }

    let discount = 0;
    if (coupon.type === "percent") {
      discount = Math.round((Number(total) * coupon.discount) / 100 * 100) / 100;
    } else {
      discount = Math.min(coupon.discount, Number(total));
    }

    return NextResponse.json({
      valid: true,
      discount,
      type: coupon.type,
      code: coupon.code,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao validar cupom" },
      { status: 500 }
    );
  }
}
