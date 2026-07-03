"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { api } from "@/services/api";
import { useAuthStore } from "@/store/auth-store";

const schema = z.object({
  email: z.email(),
  password: z.string().min(1),
  tenantSlug: z.string().min(2),
});

type FormValues = z.infer<typeof schema>;

export function LoginForm() {
  const router = useRouter();
  const setTokens = useAuthStore((state) => state.setTokens);
  const form = useForm<FormValues>({
    defaultValues: { email: "", password: "", tenantSlug: "" },
    resolver: zodResolver(schema),
  });
  const mutation = useMutation({
    mutationFn: api.login,
    onSuccess: (data) => {
      setTokens(data);
      router.push("/dashboard");
    },
  });

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit((values) => mutation.mutate(values))}>
      <input className="w-full rounded-md border px-3 py-2" placeholder="Organization slug" {...form.register("tenantSlug")} />
      <input className="w-full rounded-md border px-3 py-2" placeholder="Email" {...form.register("email")} />
      <input className="w-full rounded-md border px-3 py-2" placeholder="Password" type="password" {...form.register("password")} />
      {mutation.isError ? <p className="text-sm text-red-600">Login failed.</p> : null}
      <Button className="w-full" disabled={mutation.isPending}>
        {mutation.isPending ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}
