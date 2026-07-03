"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: Readonly<{
  error: Error & { digest?: string };
  reset: () => void;
}>) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <section className="max-w-md space-y-4">
        <h1 className="text-3xl font-semibold">Something went wrong</h1>
        <p className="text-sm text-slate-500">
          BillFlow could not load this view. The request has been captured by the app boundary.
        </p>
        <Button onClick={reset}>Try again</Button>
      </section>
    </main>
  );
}
