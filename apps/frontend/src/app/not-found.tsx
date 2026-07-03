import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <section className="max-w-md space-y-4">
        <p className="text-sm font-medium uppercase tracking-wide text-blue-600">404</p>
        <h1 className="text-3xl font-semibold">Page not found</h1>
        <p className="text-sm text-slate-500">
          The page you requested does not exist or has moved.
        </p>
        <Button asChild>
          <Link href="/dashboard">Return to dashboard</Link>
        </Button>
      </section>
    </main>
  );
}
