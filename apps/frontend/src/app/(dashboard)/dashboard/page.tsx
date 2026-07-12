"use client";
import dynamic from "next/dynamic";
import { PageHeader } from "@/components/ui/page-header";

const DashboardView = dynamic(
  () => import("@/features/dashboard/dashboard-view").then((m) => m.DashboardView),
  { ssr: false },
);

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
