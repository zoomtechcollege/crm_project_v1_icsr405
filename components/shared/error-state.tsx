import { AlertTriangle } from "lucide-react";

type ErrorStateProps = {
  title: string;
  message: string;
  onRetry?: () => void;
};

export function ErrorState({ title, message, onRetry }: ErrorStateProps) {
  return (
    <section
      role="alert"
      className="rounded-xl border border-red-200 bg-red-50 p-6 text-right"
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 size-5 text-red-600" aria-hidden="true" />
        <div className="flex-1">
          <h2 className="text-base font-semibold text-red-900">{title}</h2>
          <p className="mt-1 text-sm text-red-700">{message}</p>
          {onRetry ? (
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            >
              נסה שוב
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
