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
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  organizationName: z.string().min(2),
  password: z.string().min(10),
  slug: z.string().min(2),
});

type FormValues = z.infer<typeof schema>;

export function RegisterForm() {
  const router = useRouter();
  const setTokens = useAuthStore((state) => state.setTokens);
  const form = useForm<FormValues>({
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      organizationName: "",
      password: "",
      slug: "",
    },
    resolver: zodResolver(schema),
  });
  const mutation = useMutation({
    mutationFn: api.register,
    onSuccess: (data) => {
      setTokens(data);
      router.push("/dashboard");
    },
  });

  return (
    <form className="space-y-4" onSubmit={form.handleSubmit((values) => mutation.mutate(values))}>
      <input className="w-full rounded-md border px-3 py-2" placeholder="Organization name" {...form.register("organizationName")} />
      <input className="w-full rounded-md border px-3 py-2" placeholder="Slug" {...form.register("slug")} />
      <div className="grid gap-3 sm:grid-cols-2">
        <input className="rounded-md border px-3 py-2" placeholder="First name" {...form.register("firstName")} />
        <input className="rounded-md border px-3 py-2" placeholder="Last name" {...form.register("lastName")} />
      </div>
      <input className="w-full rounded-md border px-3 py-2" placeholder="Email" {...form.register("email")} />
      <input className="w-full rounded-md border px-3 py-2" placeholder="Password" type="password" {...form.register("password")} />
      {mutation.isError ? <p className="text-sm text-red-600">Registration failed.</p> : null}
      <Button className="w-full" disabled={mutation.isPending}>
        {mutation.isPending ? "Creating workspace..." : "Create workspace"}
      </Button>
    </form>
  );
}
