import { PageHeader } from "@/components/ui/page-header";
import { DashboardView } from "@/features/dashboard/dashboard-view";

export default function DashboardPage() {
  return (
    <section>
      <PageHeader
        title="Dashboard"
        description="Monitor subscription revenue, collection health, and platform activity."
      />
      <DashboardView />
    </section>
  );
}
