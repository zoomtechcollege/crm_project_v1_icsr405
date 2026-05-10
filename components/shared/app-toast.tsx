"use client";

import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      richColors
      closeButton
      position="top-left"
      expand={false}
      toastOptions={{
        className: "font-sans",
      }}
    />
  );
}
