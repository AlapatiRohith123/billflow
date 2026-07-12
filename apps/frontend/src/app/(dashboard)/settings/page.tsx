"use client";
import { PageHeader } from "@/components/ui/page-header";
import { ResourceList } from "@/features/crud/resource-list";
import { api } from "@/services/api";

export default function SettingsPage() {
  return (
    <section>
      <PageHeader
        title="Settings"
        description="Control application preferences, integrations, notifications, and security posture."
      />
      <ResourceList
        emptyLabel="No notifications found."
        queryFn={api.notifications}
        queryKey={["notifications"]}
        renderItem={(item, index) => (
          <article className="rounded-lg border bg-white p-4" key={index}>
            <pre className="overflow-auto text-xs">{JSON.stringify(item, null, 2)}</pre>
          </article>
        )}
      />
    </section>
  );
}
