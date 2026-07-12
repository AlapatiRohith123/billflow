"use client";
import dynamic from "next/dynamic";
import { PageHeader } from "@/components/ui/page-header";

const DashboardView = dynamic(
  () => import("@/features/dashboard/dashboard-view").then((m) => m.DashboardView),
  { ssr: false },
);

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
