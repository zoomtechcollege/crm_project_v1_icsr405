"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getFriendlyErrorMessage } from "@/features/_shared/utils/error-messages";
import { userEditFormSchema, type UserEditFormValues } from "@/features/users/schemas/user-edit.schema";
import { updateUser } from "@/features/users/services/users.service";
import type { User } from "@/features/users/types/user.types";

type UserEditDialogProps = {
  user: User | null;
  open: boolean;
  onClose: () => void;
  onSaved: (user: User) => void;
};

export function UserEditDialog({ user, open, onClose, onSaved }: UserEditDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<UserEditFormValues>({
    resolver: zodResolver(userEditFormSchema),
    defaultValues: { fullName: "", role: "", phone: "" },
  });

  useEffect(() => {
    if (user && open) {
      reset({
        fullName: user.fullName,
        role: user.role,
        phone: user.phone ?? "",
      });
    }
  }, [user, open, reset]);

  if (!open || !user) return null;

  const onSubmit = async (values: UserEditFormValues) => {
    try {
      const updated = await updateUser(user.id, {
        fullName: values.fullName,
        role: values.role,
        phone: values.phone?.trim() ? values.phone.trim() : undefined,
      });
      onSaved(updated);
      toast.success("פרטי המשתמש עודכנו.");
      onClose();
    } catch (error) {
      toast.error(getFriendlyErrorMessage(error));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="עריכת משתמש"
        className="w-full max-w-md rounded-lg bg-white p-5 shadow-xl"
      >
        <h2 className="text-lg font-semibold">עריכת משתמש</h2>
        <p className="mt-1 text-sm text-zinc-600">{user.email}</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-3">
          <div>
            <Label htmlFor="edit-fullName">שם מלא</Label>
            <Input id="edit-fullName" className="mt-1" {...register("fullName")} />
            {errors.fullName ? (
              <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
            ) : null}
          </div>
          <div>
            <Label htmlFor="edit-role">תפקיד</Label>
            <Input id="edit-role" className="mt-1" {...register("role")} />
            {errors.role ? <p className="mt-1 text-xs text-red-600">{errors.role.message}</p> : null}
          </div>
          <div>
            <Label htmlFor="edit-phone">טלפון</Label>
            <Input id="edit-phone" className="mt-1" {...register("phone")} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              ביטול
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "שומר..." : "שמירה"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
