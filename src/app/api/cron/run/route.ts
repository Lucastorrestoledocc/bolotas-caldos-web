import { NextRequest, NextResponse } from "next/server";
import { runAllAutomations } from "@/cron/automation";

const CRON_SECRET = process.env.CRON_SECRET || "change-me-in-production";

export async function GET(request: NextRequest) {
  try {
    const auth = request.headers.get("authorization");
    const secret = request.nextUrl.searchParams.get("secret");
    const token = auth?.replace("Bearer ", "") || secret;
    if (token !== CRON_SECRET) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }
    await runAllAutomations();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[cron run]", error);
    return NextResponse.json(
      { error: "Erro ao executar automações" },
      { status: 500 }
    );
  }
}
