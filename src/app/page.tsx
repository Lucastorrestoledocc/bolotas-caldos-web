import Link from "next/link";
import { Hero } from "@/components/Hero";
import { UtensilsCrossed, Zap, MessageCircle } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="text-center text-2xl font-bold text-gray-900 sm:text-3xl">
          Por que pedir por aqui?
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          <div className="animate-slide-up rounded-2xl border bg-white p-6 text-center shadow-soft">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-primary-600">
              <UtensilsCrossed className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-gray-900">Cardápio completo</h3>
            <p className="mt-1 text-sm text-gray-600">
              Todos os pratos e bebidas em um só lugar, com preços e descrições.
            </p>
          </div>
          <div className="animate-slide-up rounded-2xl border bg-white p-6 text-center shadow-soft">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-accent-100 text-accent-500">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-gray-900">Pedido rápido</h3>
            <p className="mt-1 text-sm text-gray-600">
              Monte seu carrinho e envie direto pelo WhatsApp em um clique.
            </p>
          </div>
          <div className="animate-slide-up rounded-2xl border bg-white p-6 text-center shadow-soft">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <MessageCircle className="h-6 w-6" />
            </div>
            <h3 className="font-semibold text-gray-900">Entrega ou retirada</h3>
            <p className="mt-1 text-sm text-gray-600">
              Combine o pedido pelo WhatsApp: endereço, horário e pagamento.
            </p>
          </div>
        </div>
        <div className="mt-14 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-8 py-3.5 font-semibold text-white shadow-soft transition hover:bg-primary-600"
          >
            Ver cardápio completo
          </Link>
        </div>
      </section>
    </>
  );
}
