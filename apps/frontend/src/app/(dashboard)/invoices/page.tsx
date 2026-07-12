"use client";

import { PageHeader } from "@/components/ui/page-header";
import { ResourceList } from "@/features/crud/resource-list";
import { api } from "@/services/api";

export default function InvoicesPage() {
  return (
    <section>
      <PageHeader
        title="Invoices"
        description="Review invoice lifecycle, payment state, and customer billing documents."
      />
      <ResourceList
        emptyLabel="No invoices found."
        queryFn={api.invoices}
        queryKey={["invoices"]}
        renderItem={(item, index) => (
          <article className="rounded-lg border bg-white p-4" key={index}>
            <pre className="overflow-auto text-xs">{JSON.stringify(item, null, 2)}</pre>
          </article>
        )}
      />
    </section>
  );
}
