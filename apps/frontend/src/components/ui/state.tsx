import { Button } from "@/components/ui/button";

export function LoadingState({ label = "Loading" }: Readonly<{ label?: string }>) {
  return <div className="rounded-lg border bg-white p-6 text-sm text-slate-500">{label}...</div>;
}

export function EmptyState({ label }: Readonly<{ label: string }>) {
  return <div className="rounded-lg border bg-white p-6 text-sm text-slate-500">{label}</div>;
}

export function ErrorState({
  label = "Something went wrong",
  retry,
}: Readonly<{ label?: string; retry?: () => void }>) {
  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-sm text-red-700">
      <p>{label}</p>
      {retry ? (
        <Button className="mt-4" size="sm" onClick={retry}>
          Retry
        </Button>
      ) : null}
    </div>
  );
}
