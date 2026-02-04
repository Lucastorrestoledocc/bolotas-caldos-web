import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { sendMessage, sendTemplate } from "@/services/whatsapp";

export async function POST(request: NextRequest) {
  try {
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const body = await request.json();
    const { phone, text, template, variables } = body;

    if (!phone) {
      return NextResponse.json(
        { error: "Telefone é obrigatório" },
        { status: 400 }
      );
    }

    if (template && variables) {
      const result = await sendTemplate(phone, template, variables);
      return NextResponse.json(result);
    }

    if (text) {
      const result = await sendMessage(phone, text);
      return NextResponse.json(result);
    }

    return NextResponse.json(
      { error: "Envie text ou template + variables" },
      { status: 400 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao enviar mensagem" },
      { status: 500 }
    );
  }
}
