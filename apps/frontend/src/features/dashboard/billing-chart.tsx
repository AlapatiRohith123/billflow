"use client";

import { useEffect, useState } from "react";
import type * as Recharts from "recharts";

type BillingChartProps = {
  data: Array<{ label: string; value: number }>;
};

export function BillingChart({ data }: BillingChartProps) {
  const [chartComponents, setChartComponents] = useState<typeof Recharts | null>(null);

  useEffect(() => {
    void import("recharts").then((mod) => {
      setChartComponents(mod);
    });
  }, []);

  if (!chartComponents) {
    return (
      <div className="flex h-full w-full items-center justify-center text-sm text-slate-500">
        Loading chart...
      </div>
    );
  }

  const { ResponsiveContainer, BarChart, XAxis, YAxis, Tooltip, Bar } = chartComponents;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <XAxis dataKey="label" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#2563eb" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
