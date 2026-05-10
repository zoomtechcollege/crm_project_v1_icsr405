import Link from "next/link";
import { RoutePageHeader } from "@/components/layout/route-page-header";
import { ErrorState } from "@/components/shared/error-state";
import { getFriendlyErrorMessage } from "@/features/_shared/utils/error-messages";
import { ProductEditForm } from "@/features/products/components/product-edit-form";
import { getCategories } from "@/features/products/services/categories.service";
import { getProductById, getProducts } from "@/features/products/services/products.service";
import type { Category } from "@/features/products/types/category.types";
import type { Product } from "@/features/products/types/product.types";

type ProductEditPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateStaticParams() {
  const response = await getProducts();
  return response.data.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductEditPage({ params }: ProductEditPageProps) {
  const { id } = await params;

  let product: Product;
  let categories: Category[];

  try {
    [product, categories] = await Promise.all([getProductById(id), getCategories()]);
  } catch (error) {
    return <ErrorState title="לא ניתן לטעון את המוצר" message={getFriendlyErrorMessage(error)} />;
  }

  return (
    <section className="space-y-6">
      <Link
        href="/products"
        className="inline-flex text-sm font-medium text-zinc-700 underline-offset-4 hover:underline"
      >
        חזרה לרשימת מוצרים
      </Link>
      <RoutePageHeader
        title={`עריכת מוצר: ${product.name}`}
        description="עדכון פרטי המוצר, מלאי ופרסום בחנות."
      />
      <ProductEditForm product={product} categories={categories} />
    </section>
  );
}
