import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get("categoryId");
    const available = searchParams.get("available");

    const products = await prisma.product.findMany({
      where: {
        ...(categoryId ? { categoryId } : {}),
        ...(available !== null && available !== undefined
          ? { available: available === "true" }
          : {}),
      },
      include: { category: true },
      orderBy: [{ category: { order: "asc" } }, { order: "asc" }, { name: "asc" }],
    });
    return NextResponse.json(products);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao listar produtos" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, price, categoryId, image, available } = body;
    if (!name || price == null || !categoryId) {
      return NextResponse.json(
        { error: "Nome, preço e categoria são obrigatórios" },
        { status: 400 }
      );
    }
    const slug = slugify(name);
    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description: description ?? null,
        price: Number(price),
        categoryId,
        image: image ?? null,
        available: available !== false,
      },
      include: { category: true },
    });
    return NextResponse.json(product);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao criar produto" },
      { status: 500 }
    );
  }
}
