"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { ErrorState } from "@/components/shared/error-state";
import { getFriendlyErrorMessage } from "@/features/_shared/utils/error-messages";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    toast.error("תקלה במערכת", {
      description: getFriendlyErrorMessage(error),
    });
  }, [error]);

  return (
    <html lang="he" dir="rtl">
      <body className="bg-zinc-50 p-4 sm:p-8">
        <div className="mx-auto mt-10 w-full max-w-2xl">
          <ErrorState
            title="משהו השתבש"
            message={getFriendlyErrorMessage(error)}
            onRetry={reset}
          />
        </div>
      </body>
    </html>
  );
}
