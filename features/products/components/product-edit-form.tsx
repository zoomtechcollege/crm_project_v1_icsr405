"use client";

import { useRouter } from "next/navigation";
import { Controller, useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getFriendlyErrorMessage } from "@/features/_shared/utils/error-messages";
import {
  productEditFormSchema,
  type ProductEditFormValues,
} from "@/features/products/schemas/product-edit.schema";
import { updateProduct } from "@/features/products/services/products.service";
import type { Category } from "@/features/products/types/category.types";
import type { Product } from "@/features/products/types/product.types";

type ProductEditFormProps = {
  product: Product;
  categories: Category[];
};

export function ProductEditForm({ product, categories }: ProductEditFormProps) {
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProductEditFormValues>({
    resolver: zodResolver(productEditFormSchema) as Resolver<ProductEditFormValues>,
    defaultValues: {
      name: product.name,
      description: product.description,
      sku: product.sku,
      price: product.price,
      stockQuantity: product.stockQuantity,
      isPublished: product.isPublished,
      imageUrl: product.imageUrl ?? "",
      categoryId: product.categoryId ?? "",
    },
  });

  const onSubmit = async (values: ProductEditFormValues) => {
    try {
      await updateProduct(product.id, {
        name: values.name,
        description: values.description,
        sku: values.sku,
        price: values.price,
        stockQuantity: values.stockQuantity,
        isPublished: values.isPublished,
        imageUrl: values.imageUrl,
        categoryId: values.categoryId,
        currency: product.currency,
      });
      toast.success("המוצר עודכן בהצלחה.");
      router.push("/products");
      router.refresh();
    } catch (error) {
      toast.error(getFriendlyErrorMessage(error));
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto max-w-2xl space-y-4 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm"
    >
      <div>
        <Label htmlFor="product-name">שם מוצר</Label>
        <Input id="product-name" className="mt-1" {...register("name")} />
        {errors.name ? <p className="mt-1 text-xs text-red-600">{errors.name.message}</p> : null}
      </div>

      <div>
        <Label htmlFor="product-desc">תיאור</Label>
        <Textarea id="product-desc" rows={4} className="mt-1" {...register("description")} />
        {errors.description ? (
          <p className="mt-1 text-xs text-red-600">{errors.description.message}</p>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="product-sku">מק״ט</Label>
          <Input id="product-sku" className="mt-1" {...register("sku")} />
          {errors.sku ? <p className="mt-1 text-xs text-red-600">{errors.sku.message}</p> : null}
        </div>
        <div>
          <Label htmlFor="product-price">מחיר ({product.currency})</Label>
          <Input
            id="product-price"
            type="number"
            step="0.01"
            min={0}
            className="mt-1"
            {...register("price")}
          />
          {errors.price ? <p className="mt-1 text-xs text-red-600">{errors.price.message}</p> : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="product-stock">כמות במלאי</Label>
          <Input id="product-stock" type="number" min={0} className="mt-1" {...register("stockQuantity")} />
          {errors.stockQuantity ? (
            <p className="mt-1 text-xs text-red-600">{errors.stockQuantity.message}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="product-category">קטגוריה</Label>
          <select
            id="product-category"
            className="mt-1 flex h-9 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
            {...register("categoryId")}
          >
            <option value="">ללא קטגוריה</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          {errors.categoryId ? (
            <p className="mt-1 text-xs text-red-600">{errors.categoryId.message as string}</p>
          ) : null}
        </div>
      </div>

      <div className="flex items-center">
        <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-800">
          <Controller
            name="isPublished"
            control={control}
            render={({ field }) => (
              <input
                type="checkbox"
                checked={field.value}
                onChange={(e) => field.onChange(e.target.checked)}
                onBlur={field.onBlur}
                ref={field.ref}
                className="size-4 rounded border-zinc-300"
              />
            )}
          />
          מוצר מפורסם בחנות
        </label>
      </div>

      <div>
        <Label htmlFor="product-image">כתובת תמונה (URL)</Label>
        <Input id="product-image" type="url" placeholder="https://..." className="mt-1" {...register("imageUrl")} />
        {errors.imageUrl ? (
          <p className="mt-1 text-xs text-red-600">{errors.imageUrl.message as string}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={() => router.push("/products")}>
          ביטול
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "שומר..." : "שמירת מוצר"}
        </Button>
      </div>
    </form>
  );
}
