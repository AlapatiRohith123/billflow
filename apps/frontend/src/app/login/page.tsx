import Link from "next/link";

import { LoginForm } from "@/features/auth/login-form";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <section className="w-full max-w-md rounded-lg border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Sign in to BillFlow</h1>
        <p className="mt-2 text-sm text-slate-500">Use your organization slug and account email.</p>
        <div className="mt-6">
          <LoginForm />
        </div>
        <p className="mt-4 text-sm text-slate-500">
          New here?{" "}
          <Link className="font-medium text-blue-600" href={"/register"}>
            Create an organization
          </Link>
        </p>
      </section>
    </main>
  );
}
