"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, UtensilsCrossed, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

const navLinks = [
  { href: "/", label: "Início" },
  { href: "/menu", label: "Cardápio" },
];

export function Navbar() {
  const pathname = usePathname();
  const { count, openCartDrawer } = useCart();
  const [open, setOpen] = useState(false);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-orange-100 bg-white/95 shadow-soft-lg backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-primary-600 font-semibold transition hover:text-primary-700"
        >
          <UtensilsCrossed className="h-6 w-6 sm:h-7 sm:w-7" />
          <span className="text-lg sm:text-xl">Restaurante</span>
        </Link>

        <nav className="hidden md:flex md:items-center md:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition ${
                pathname === link.href
                  ? "text-primary-600"
                  : "text-gray-600 hover:text-primary-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={openCartDrawer}
            className="relative flex items-center gap-1 rounded-full bg-primary-50 px-3 py-2 text-sm font-medium text-primary-700 shadow-soft transition hover:bg-primary-100"
            aria-label="Abrir carrinho"
          >
            <ShoppingBag className="h-5 w-5" />
            <span>Carrinho</span>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-500 text-xs font-bold text-white">
                {count > 99 ? "99+" : count}
              </span>
            )}
          </button>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openCartDrawer}
            className="relative rounded-full p-2 text-primary-600 hover:bg-primary-50"
            aria-label="Abrir carrinho"
          >
            <ShoppingBag className="h-6 w-6" />
            {count > 0 && (
              <span className="absolute right-0 top-0 flex h-4 w-4 items-center justify-center rounded-full bg-primary-500 text-[10px] font-bold text-white">
                {count > 99 ? "99+" : count}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="animate-fade-in border-t border-orange-100 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  pathname === link.href
                    ? "bg-primary-50 text-primary-700"
                    : "text-gray-600"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openCartDrawer();
              }}
              className="rounded-lg px-3 py-2 text-sm font-medium text-primary-600 text-left w-full"
            >
              Carrinho ({count})
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
