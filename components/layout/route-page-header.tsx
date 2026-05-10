interface RoutePageHeaderProps {
  title: string;
  description: string;
}

export function RoutePageHeader({ title, description }: RoutePageHeaderProps) {
  return (
    <header className="mb-6 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-semibold text-zinc-900">{title}</h2>
      <p className="mt-2 text-sm text-zinc-600">{description}</p>
    </header>
  );
}
