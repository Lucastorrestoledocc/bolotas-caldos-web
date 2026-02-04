export function formatPrice(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string | null;
};

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  total: number,
  address?: string,
  notes?: string
): string {
  const lines = items.map(
    (i) => `• ${i.name} x${i.quantity} - ${formatPrice(i.price * i.quantity)}`
  );
  const body = [
    "🛒 *Novo pedido*",
    "",
    ...lines,
    "",
    `*Total: ${formatPrice(total)}*`,
    address ? `\n📍 Endereço: ${address}` : "",
    notes ? `\n📝 Observações: ${notes}` : "",
  ].join("\n");
  return encodeURIComponent(body);
}

/** Mensagem amigável para o cliente enviar (confirmar pedido) */
export function buildWhatsAppConfirmMessage(
  items: CartItem[],
  total: number,
  address?: string,
  notes?: string
): string {
  const lines = items.map((i) => `${i.quantity}x ${i.name}`);
  const parts = [
    "Olá, quero confirmar meu pedido:",
    "",
    ...lines,
    "",
    `Total: ${formatPrice(total)}`,
  ];
  if (address) parts.push(`\nEndereço: ${address}`);
  if (notes) parts.push(`\nObservações: ${notes}`);
  return encodeURIComponent(parts.join("\n"));
}
