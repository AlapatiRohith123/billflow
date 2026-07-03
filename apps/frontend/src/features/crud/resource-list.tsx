"use client";

import { useQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";

import { EmptyState, ErrorState, LoadingState } from "@/components/ui/state";

type ResourceListProps<TItem> = {
  emptyLabel: string;
  queryKey: string[];
  queryFn: () => Promise<TItem[]>;
  renderItem: (item: TItem, index: number) => ReactNode;
};

export function ResourceList<TItem>({
  emptyLabel,
  queryFn,
  queryKey,
  renderItem,
}: ResourceListProps<TItem>) {
  const query = useQuery({ queryFn, queryKey });

  if (query.isLoading) return <LoadingState />;
  if (query.isError) return <ErrorState retry={() => void query.refetch()} />;
  if (!query.data?.length) return <EmptyState label={emptyLabel} />;

  return <div className="space-y-3">{query.data.map(renderItem)}</div>;
}
