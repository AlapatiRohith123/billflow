"use client";
import { PageHeader } from "@/components/ui/page-header";
import { ResourceList } from "@/features/crud/resource-list";
import { api } from "@/services/api";

export default function UsersPage() {
  return (
    <section>
      <PageHeader
        title="Users"
        description="Administer organization members, access levels, and invitation workflows."
      />
      <ResourceList
        emptyLabel="No users found."
        queryFn={api.users}
        queryKey={["users"]}
        renderItem={(item, index) => (
          <article className="rounded-lg border bg-white p-4" key={index}>
            <pre className="overflow-auto text-xs">{JSON.stringify(item, null, 2)}</pre>
          </article>
        )}
      />
    </section>
  );
}
