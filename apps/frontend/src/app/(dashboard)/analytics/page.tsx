import { PageHeader } from "@/components/ui/page-header";
import { DashboardView } from "@/features/dashboard/dashboard-view";

export default function AnalyticsPage() {
  return (
    <section>
      <PageHeader
        title="Analytics"
        description="Explore growth, retention, revenue, and collections performance."
      />
      <DashboardView />
    </section>
  );
}
