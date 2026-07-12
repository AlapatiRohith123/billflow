"use client";
import { PageHeader } from "@/components/ui/page-header";
import { ResourceList } from "@/features/crud/resource-list";
import { api } from "@/services/api";

export default function OrganizationPage() {
  return (
    <section>
      <PageHeader
        title="Organization"
        description="Manage company profile, tenant preferences, and operational identity."
      />
      <ResourceList
        emptyLabel="Organization profile is unavailable."
        queryFn={async () => [await api.organization()]}
        queryKey={["organization"]}
        renderItem={(item, index) => (
          <article className="rounded-lg border bg-white p-4" key={index}>
            <pre className="overflow-auto text-xs">{JSON.stringify(item, null, 2)}</pre>
          </article>
        )}
      />
    </section>
  );
}
