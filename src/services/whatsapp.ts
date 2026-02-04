/**
 * Serviço WhatsApp: mock local (console.log).
 * Preparado para integrar WhatsApp Cloud API depois.
 */

import { prisma } from "@/lib/prisma";

const MOCK = process.env.WHATSAPP_MOCK !== "false";

export async function sendMessage(phone: string, text: string): Promise<{ ok: boolean }> {
  const normalized = phone.replace(/\D/g, "");
  const fullPhone = normalized.startsWith("55") ? normalized : `55${normalized}`;

  try {
    if (MOCK) {
      console.log("[WhatsApp MOCK] sendMessage", { to: fullPhone, text: text.slice(0, 80) + "..." });
    }
    // TODO: integrar WhatsApp Cloud API
    // const res = await axios.post(WHATSAPP_API_URL, { ... });

    await prisma.messageLog.create({
      data: {
        phone: fullPhone,
        message: text,
        status: MOCK ? "sent" : "sent",
        kind: null,
        orderId: null,
      },
    });
    return { ok: true };
  } catch (e) {
    console.error("[WhatsApp] sendMessage error", e);
    await prisma.messageLog.create({
      data: {
        phone: fullPhone,
        message: text,
        status: "failed",
        kind: null,
        orderId: null,
      },
    }).catch(() => {});
    return { ok: false };
  }
}

export async function sendTemplate(
  phone: string,
  template: string,
  variables: Record<string, string>
): Promise<{ ok: boolean }> {
  let text = template;
  Object.entries(variables).forEach(([key, value]) => {
    text = text.replace(new RegExp(`\\{\\{${key}\\}\\}`, "g"), value);
  });
  return sendMessage(phone, text);
}
