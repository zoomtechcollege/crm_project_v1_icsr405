import { RoutePageHeader } from "@/components/layout/route-page-header";
import { ProductsPageClient } from "@/features/products/components/products-page-client";
import { getCategories } from "@/features/products/services/categories.service";
import { getProducts } from "@/features/products/services/products.service";

export default async function ProductsPage() {
  const [productsResult, categories] = await Promise.all([
    getProducts({ page: 1, pageSize: 50 }),
    getCategories(),
  ]);

  return (
    <section className="space-y-6">
      <RoutePageHeader
        title="ניהול מוצרים"
        description="רשימת מוצרים, מלאי ומחירים. לעריכה מלאה של כרטיס מוצר יש לבחור ״עריכה״."
      />
      <ProductsPageClient initialProducts={productsResult.data} categories={categories} />
    </section>
  );
}
