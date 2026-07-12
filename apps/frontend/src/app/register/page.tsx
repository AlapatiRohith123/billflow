import Link from "next/link";

import { RegisterForm } from "@/features/auth/register-form";

export default function RegisterPage() {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <section className="w-full max-w-lg rounded-lg border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Create your BillFlow organization</h1>
        <p className="mt-2 text-sm text-slate-500">
          Start with an owner account and isolated tenant workspace.
        </p>
        <div className="mt-6">
          <RegisterForm />
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Already registered?{" "}
          <Link className="font-medium text-blue-600" href={"/login"}>
            Sign in
          </Link>
        </p>
      </section>
    </main>
  );
}
