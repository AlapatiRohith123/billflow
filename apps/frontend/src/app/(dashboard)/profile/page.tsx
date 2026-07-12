"use client";
import { PageHeader } from "@/components/ui/page-header";
import { ResourceList } from "@/features/crud/resource-list";
import { api } from "@/services/api";

export default function ProfilePage() {
  return (
    <section>
      <PageHeader
        title="Profile"
        description="Manage personal account preferences and workspace-facing profile information."
      />
      <ResourceList
        emptyLabel="No profile data found."
        queryFn={api.users}
        queryKey={["profile-users"]}
        renderItem={(item, index) => (
          <article className="rounded-lg border bg-white p-4" key={index}>
            <pre className="overflow-auto text-xs">{JSON.stringify(item, null, 2)}</pre>
          </article>
        )}
      />
    </section>
  );
}
