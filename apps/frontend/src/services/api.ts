import { httpClient } from "@/services/http-client";

type ApiSuccess<TData> = {
  data: TData;
  success: true;
};

const unwrap = async <TData>(request: Promise<{ data: ApiSuccess<TData> }>) =>
  (await request).data.data;

export const api = {
  auditLogs: () => unwrap<unknown[]>(httpClient.get("/audit-logs")),
  dashboard: () => unwrap<Record<string, unknown>>(httpClient.get("/dashboard")),
  forgotPassword: (body: { email: string; tenantSlug: string }) =>
    unwrap<{ resetToken: string | null }>(httpClient.post("/auth/forgot-password", body)),
  generateInvoice: (body: {
    dueDate: string;
    items: Array<{ description: string; quantity: number; tax: number; unitPrice: number }>;
    subscriptionId?: string;
  }) => unwrap<unknown>(httpClient.post("/invoices", body)),
  inviteUser: (body: { email: string; firstName: string; lastName: string; role: string }) =>
    unwrap<unknown>(httpClient.post("/users/invitations", body)),
  invoices: () => unwrap<unknown[]>(httpClient.get("/invoices")),
  login: (body: { email: string; password: string; tenantSlug: string }) =>
    unwrap<{ accessToken: string; refreshToken: string; tenant: unknown; user: unknown }>(
      httpClient.post("/auth/login", body),
    ),
  notifications: () => unwrap<unknown[]>(httpClient.get("/notifications")),
  organization: () => unwrap<Record<string, unknown>>(httpClient.get("/organization")),
  payments: () => unwrap<unknown[]>(httpClient.get("/payments")),
  plans: () => unwrap<unknown[]>(httpClient.get("/plans")),
  recordPayment: (body: { amount: number; gateway: string; invoiceId: string }) =>
    unwrap<unknown>(httpClient.post("/payments", body)),
  register: (body: {
    email: string;
    firstName: string;
    lastName: string;
    organizationName: string;
    password: string;
    slug: string;
  }) =>
    unwrap<{ accessToken: string; refreshToken: string; tenant: unknown; user: unknown }>(
      httpClient.post("/auth/register", body),
    ),
  subscribe: (body: { billingCycle: string; planId: string }) =>
    unwrap<unknown>(httpClient.post("/subscriptions", body)),
  subscription: () => unwrap<unknown>(httpClient.get("/subscriptions/active")),
  updateOrganization: (body: Record<string, unknown>) =>
    unwrap<unknown>(httpClient.patch("/organization", body)),
  users: () => unwrap<unknown[]>(httpClient.get("/users")),
};
