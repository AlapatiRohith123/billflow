"use client";

import { PageHeader } from "@/components/ui/page-header";
import { ResourceList } from "@/features/crud/resource-list";
import { api } from "@/services/api";

export default function BillingPage() {
  return (
    <section>
      <PageHeader
        title="Billing"
        description="Configure customer billing policies, collection settings, and payment operations."
      />
      <ResourceList
        emptyLabel="No payments found."
        queryFn={api.payments}
        queryKey={["payments"]}
        renderItem={(item, index) => (
          <article className="rounded-lg border bg-white p-4" key={index}>
            <pre className="overflow-auto text-xs">{JSON.stringify(item, null, 2)}</pre>
          </article>
        )}
      />
    </section>
  );
}
