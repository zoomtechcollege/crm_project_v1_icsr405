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
import { createProduct } from "@/features/products/services/products.service";
import type { Category } from "@/features/products/types/category.types";

const DEFAULT_CURRENCY = "ILS";

type ProductCreateFormProps = {
  categories: Category[];
};

export function ProductCreateForm({ categories }: ProductCreateFormProps) {
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProductEditFormValues>({
    resolver: zodResolver(productEditFormSchema) as Resolver<ProductEditFormValues>,
    defaultValues: {
      name: "",
      description: "",
      sku: "",
      price: 0,
      stockQuantity: 0,
      isPublished: false,
      imageUrl: "",
      categoryId: "",
    },
  });

  const onSubmit = async (values: ProductEditFormValues) => {
    try {
      const created = await createProduct({
        name: values.name,
        description: values.description,
        sku: values.sku,
        price: values.price,
        stockQuantity: values.stockQuantity,
        isPublished: values.isPublished,
        imageUrl: values.imageUrl,
        categoryId: values.categoryId,
        currency: DEFAULT_CURRENCY,
      });
      toast.success("המוצר נוצר בהצלחה.");
      router.push(`/products/${created.id}/edit`);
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
        <Label htmlFor="new-product-name">שם מוצר</Label>
        <Input id="new-product-name" className="mt-1" {...register("name")} />
        {errors.name ? <p className="mt-1 text-xs text-red-600">{errors.name.message}</p> : null}
      </div>

      <div>
        <Label htmlFor="new-product-desc">תיאור</Label>
        <Textarea id="new-product-desc" rows={4} className="mt-1" {...register("description")} />
        {errors.description ? (
          <p className="mt-1 text-xs text-red-600">{errors.description.message}</p>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="new-product-sku">מק״ט</Label>
          <Input id="new-product-sku" className="mt-1" {...register("sku")} />
          {errors.sku ? <p className="mt-1 text-xs text-red-600">{errors.sku.message}</p> : null}
        </div>
        <div>
          <Label htmlFor="new-product-price">מחיר ({DEFAULT_CURRENCY})</Label>
          <Input
            id="new-product-price"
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
          <Label htmlFor="new-product-stock">כמות במלאי</Label>
          <Input
            id="new-product-stock"
            type="number"
            min={0}
            className="mt-1"
            {...register("stockQuantity")}
          />
          {errors.stockQuantity ? (
            <p className="mt-1 text-xs text-red-600">{errors.stockQuantity.message}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="new-product-category">קטגוריה</Label>
          <select
            id="new-product-category"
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
          לפרסם את המוצר בחנות מיד
        </label>
      </div>

      <div>
        <Label htmlFor="new-product-image">כתובת תמונה (URL)</Label>
        <Input
          id="new-product-image"
          type="url"
          placeholder="https://..."
          className="mt-1"
          {...register("imageUrl")}
        />
        {errors.imageUrl ? (
          <p className="mt-1 text-xs text-red-600">{errors.imageUrl.message as string}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={() => router.push("/products")}>
          ביטול
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "יוצר..." : "יצירת מוצר"}
        </Button>
      </div>
    </form>
  );
}
