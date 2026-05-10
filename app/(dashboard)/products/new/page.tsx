import Link from "next/link";
import { RoutePageHeader } from "@/components/layout/route-page-header";
import { ProductCreateForm } from "@/features/products/components/product-create-form";
import { getCategories } from "@/features/products/services/categories.service";

export default async function NewProductPage() {
  const categories = await getCategories();

  return (
    <section className="space-y-6">
      <Link
        href="/products"
        className="inline-flex text-sm font-medium text-zinc-700 underline-offset-4 hover:underline"
      >
        חזרה לרשימת מוצרים
      </Link>
      <RoutePageHeader
        title="מוצר חדש"
        description="יצירת כרטיס מוצר חדש כולל מלאי, מחיר וקטגוריה."
      />
      <ProductCreateForm categories={categories} />
    </section>
  );
}
