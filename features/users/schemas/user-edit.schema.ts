import { z } from "zod";

export const userEditFormSchema = z.object({
  fullName: z.string().min(1, "יש להזין שם מלא"),
  role: z.string().min(1, "יש לבחור או להזין תפקיד"),
  phone: z.string().optional(),
});

export type UserEditFormValues = z.infer<typeof userEditFormSchema>;
