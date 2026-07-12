"use client";
import { PageHeader } from "@/components/ui/page-header";
import { ResourceList } from "@/features/crud/resource-list";
import { api } from "@/services/api";

export default function SubscriptionsPage() {
  return (
    <section>
      <PageHeader
        title="Subscriptions"
        description="Manage subscription plans, lifecycle transitions, renewals, and cancellations."
      />
      <ResourceList
        emptyLabel="No active subscription found."
        queryFn={async () => {
          const subscription = await api.subscription();
          return subscription ? [subscription] : [];
        }}
        queryKey={["subscription"]}
        renderItem={(item, index) => (
          <article className="rounded-lg border bg-white p-4" key={index}>
            <pre className="overflow-auto text-xs">{JSON.stringify(item, null, 2)}</pre>
          </article>
        )}
      />
    </section>
  );
}
