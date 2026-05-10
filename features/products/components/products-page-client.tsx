"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { buttonVariants } from "@/components/ui/button";
import { ProductsTable } from "@/features/products/components/products-table";
import type { Category } from "@/features/products/types/category.types";
import type { Product } from "@/features/products/types/product.types";

type ProductsPageClientProps = {
  initialProducts: Product[];
  categories: Category[];
};

export function ProductsPageClient({ initialProducts, categories }: ProductsPageClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const newProductButton = (
    <Link href="/products/new" className={buttonVariants()}>
      <Plus className="size-4" aria-hidden="true" />
      מוצר חדש
    </Link>
  );

  if (initialProducts.length === 0) {
    return (
      <EmptyState
        title="אין מוצרים"
        description="לא נמצאו מוצרים להצגה. ניתן ליצור מוצר חדש כדי להתחיל."
        action={newProductButton}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">{newProductButton}</div>
      <ProductsTable
        products={initialProducts}
        categories={categories}
        searchTerm={searchTerm}
        categoryFilter={categoryFilter}
        onSearchTermChange={setSearchTerm}
        onCategoryFilterChange={setCategoryFilter}
      />
    </div>
  );
}
