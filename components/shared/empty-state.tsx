import { Inbox } from "lucide-react";

type EmptyStateProps = {
  title: string;
  description: string;
  action?: React.ReactNode;
};

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <section
      className="rounded-xl border border-dashed border-zinc-300 bg-white p-8 text-center shadow-sm"
      aria-live="polite"
    >
      <Inbox className="mx-auto mb-3 size-9 text-zinc-500" aria-hidden="true" />
      <h2 className="text-lg font-semibold text-zinc-900">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </section>
  );
}
