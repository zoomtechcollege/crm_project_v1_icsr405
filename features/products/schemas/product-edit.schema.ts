import { z } from "zod";

export const productEditFormSchema = z.object({
  name: z.string().min(1, "יש להזין שם מוצר"),
  description: z.string(),
  sku: z.string().min(1, "יש להזין מק״ט"),
  price: z.coerce.number().nonnegative("מחיר חייב להיות אי־שלילי"),
  stockQuantity: z.coerce.number().int().nonnegative("מלאי חייב להיות מספר שלם אי־שלילי"),
  isPublished: z.boolean(),
  imageUrl: z
    .union([z.literal(""), z.string().url("כתובת תמונה לא תקינה")])
    .optional()
    .transform((value) => (value === "" || value === undefined ? undefined : value)),
  categoryId: z
    .string()
    .optional()
    .transform((value) => (value === "" || value === undefined ? undefined : value)),
});

export type ProductEditFormValues = {
  name: string;
  description: string;
  sku: string;
  price: number;
  stockQuantity: number;
  isPublished: boolean;
  imageUrl?: string;
  categoryId?: string;
};
