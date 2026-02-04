"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UtensilsCrossed, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="mt-auto border-t border-orange-100 bg-gradient-to-b from-orange-50/50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-primary-600 font-semibold"
            >
              <UtensilsCrossed className="h-6 w-6" />
              Restaurante
            </Link>
            <p className="mt-2 text-sm text-gray-600">
              Sabor e qualidade para você. Peça pelo cardápio online e receba em casa.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Links</h3>
            <ul className="mt-2 space-y-1 text-sm text-gray-600">
              <li>
                <Link href="/" className="hover:text-primary-600">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/menu" className="hover:text-primary-600">
                  Cardápio
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-primary-600">
                  Carrinho
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Contato</h3>
            <ul className="mt-2 space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-primary-500" />
                Rua Exemplo, 123 – Centro
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-primary-500" />
                (11) 99999-9999
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-primary-500" />
                contato@restaurante.com
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Horário</h3>
            <p className="mt-2 text-sm text-gray-600">
              Seg–Sáb: 11h às 23h<br />
              Dom: 12h às 22h
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-orange-100 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Restaurante. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
