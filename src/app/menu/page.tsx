"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { CategoryFilter } from "@/components/CategoryFilter";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { FidelityBar } from "@/components/FidelityBar";
import { FirstVisitBanner } from "@/components/FirstVisitBanner";
import { RepeatLastOrderButton } from "@/components/RepeatLastOrderButton";
import { ProductCardSkeleton } from "@/components/ProductCardSkeleton";

type Category = {
  id: string;
  name: string;
  slug: string;
};

type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  image: string | null;
  available: boolean;
  categoryId: string;
};

export default function MenuPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then(setCategories)
      .catch(console.error);
  }, []);

  useEffect(() => {
    setLoading(true);
    const url = selectedCategoryId
      ? `/api/products?categoryId=${selectedCategoryId}`
      : "/api/products";
    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedCategoryId]);

  const byCategory = products.reduce<Record<string, Product[]>>((acc, p) => {
    const cat = p.categoryId;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(p);
    return acc;
  }, {});

  const categoriesOrder = selectedCategoryId
    ? categories.filter((c) => c.id === selectedCategoryId)
    : categories;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
        Cardápio
      </h1>
      <p className="mt-1 text-gray-600">
        Escolha os itens e adicione ao carrinho.
      </p>

      <div className="mt-4 space-y-4">
        <FidelityBar />
        <FirstVisitBanner />
        <RepeatLastOrderButton />
      </div>

      <div className="mt-6">
        <CategoryFilter
          categories={categories}
          selectedId={selectedCategoryId}
          onSelect={setSelectedCategoryId}
        />
      </div>

      {loading ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : products.length === 0 ? (
        <p className="mt-12 text-center text-gray-500">
          Nenhum produto encontrado.
        </p>
      ) : (
        <div className="mt-8 space-y-10">
          {categoriesOrder.map((cat, catIndex) => {
            const list = byCategory[cat.id];
            if (!list?.length) return null;
            const sectionLabel =
              catIndex === 0
                ? "Promoções de hoje"
                : catIndex === 1
                ? "Mais vendidos"
                : null;
            return (
              <section key={cat.id}>
                {sectionLabel && (
                  <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary-600">
                    {sectionLabel}
                  </h2>
                )}
                <h2 className="mb-4 text-lg font-semibold text-gray-900">
                  {cat.name}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((product, idx) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      showBadge={idx < 2}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
