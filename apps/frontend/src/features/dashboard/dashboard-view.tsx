"use client";

import { useQuery } from "@tanstack/react-query";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { EmptyState, ErrorState, LoadingState } from "@/components/ui/state";
import { api } from "@/services/api";

export function DashboardView() {
  const query = useQuery({ queryFn: api.dashboard, queryKey: ["dashboard"] });

  if (query.isLoading) return <LoadingState label="Loading dashboard" />;
  if (query.isError) return <ErrorState retry={() => void query.refetch()} />;

  const data = query.data ?? {};
  const chartData = [
    { label: "Invoices", value: Number(data.invoiceCount ?? 0) },
    { label: "Payments", value: Number(data.paymentCount ?? 0) },
    { label: "Spend", value: Number(data.monthlySpending ?? 0) },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        {chartData.map((metric) => (
          <article key={metric.label} className="rounded-lg border bg-white p-5 dark:bg-slate-900">
            <p className="text-sm text-slate-500">{metric.label}</p>
            <p className="mt-3 text-2xl font-semibold">{metric.value}</p>
          </article>
        ))}
      </div>
      <section className="rounded-lg border bg-white p-5 dark:bg-slate-900">
        <h2 className="mb-4 text-sm font-semibold">Billing activity</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="label" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#2563eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
      {Number(data.invoiceCount ?? 0) === 0 ? <EmptyState label="No invoices have been generated yet." /> : null}
    </div>
  );
}
