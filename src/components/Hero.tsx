import Link from "next/link";
import { ArrowRight, ChefHat } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-500 via-primary-600 to-orange-800 text-white shadow-soft-lg">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.06\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-80" />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium backdrop-blur">
            <ChefHat className="h-4 w-4" />
            Cardápio online
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Sabor que <span className="text-primary-100">entregamos</span> na sua mesa
          </h1>
          <p className="mt-4 text-lg text-primary-100 sm:text-xl">
            Escolha seus pratos favoritos, monte seu pedido e envie direto pelo WhatsApp. Simples e rápido.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-semibold text-primary-600 shadow-soft-lg transition hover:scale-105 hover:bg-primary-50 hover:shadow-xl active:scale-100"
            >
              Ver cardápio
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/cart"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/80 bg-transparent px-6 py-3.5 font-semibold text-white transition hover:bg-white/10 hover:border-white"
            >
              Meu carrinho
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
