"use client";

import { useMemo } from "react";
import Link from "next/link";
import type { Category } from "@/features/products/types/category.types";
import type { Product } from "@/features/products/types/product.types";

type ProductsTableProps = {
  products: Product[];
  categories: Category[];
  searchTerm: string;
  categoryFilter: string;
  onSearchTermChange: (value: string) => void;
  onCategoryFilterChange: (value: string) => void;
};

export function ProductsTable({
  products,
  categories,
  searchTerm,
  categoryFilter,
  onSearchTermChange,
  onCategoryFilterChange,
}: ProductsTableProps) {
  const categoryNameById = useMemo(() => {
    const map = new Map<string, string>();
    for (const category of categories) {
      map.set(category.id, category.name);
    }
    return map;
  }, [categories]);

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return products.filter((product) => {
      if (categoryFilter && product.categoryId !== categoryFilter) {
        return false;
      }
      if (!term) return true;
      const haystack = `${product.name} ${product.sku} ${product.description}`.toLowerCase();
      return haystack.includes(term);
    });
  }, [products, searchTerm, categoryFilter]);

  return (
    <section className="space-y-4 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full flex-col gap-3 sm:flex-row">
          <input
            value={searchTerm}
            onChange={(event) => onSearchTermChange(event.target.value)}
            placeholder="חיפוש לפי שם, מק״ט או תיאור"
            className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm sm:max-w-sm"
          />
          <select
            value={categoryFilter}
            onChange={(event) => onCategoryFilterChange(event.target.value)}
            className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm sm:max-w-56"
            aria-label="סינון לפי קטגוריה"
          >
            <option value="">כל הקטגוריות</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-sm">
          <thead>
            <tr className="border-b border-zinc-200 text-right text-zinc-600">
              <th className="p-2">שם</th>
              <th className="p-2">מק״ט</th>
              <th className="p-2">קטגוריה</th>
              <th className="p-2">מחיר</th>
              <th className="p-2">מלאי</th>
              <th className="p-2">מפורסם</th>
              <th className="p-2">פעולות</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((product) => (
              <tr key={product.id} className="border-b border-zinc-100">
                <td className="p-2 font-medium">{product.name}</td>
                <td className="p-2">{product.sku}</td>
                <td className="p-2 text-zinc-700">
                  {product.categoryId
                    ? (categoryNameById.get(product.categoryId) ?? "—")
                    : "—"}
                </td>
                <td className="p-2">
                  {product.price.toLocaleString("he-IL")} {product.currency}
                </td>
                <td className="p-2">{product.stockQuantity}</td>
                <td className="p-2">{product.isPublished ? "כן" : "לא"}</td>
                <td className="p-2">
                  <Link
                    href={`/products/${product.id}/edit`}
                    className="inline-flex h-8 items-center justify-center rounded-md border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100"
                  >
                    עריכה
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
