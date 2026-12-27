import type { Metadata } from "next";
import Link from "next/link";
import AdminLoginForm from "@/components/admin/AdminLoginForm";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="admin-shell grid min-h-screen place-items-center px-5 py-28">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-7 inline-flex text-xs text-white/45 transition hover:text-[#d9b98b]"
        >
          ← Back to Prakash Explores
        </Link>
        <div className="mb-8 text-center">
          <p className="text-[10px] tracking-[0.35em] text-[#c5a477]">
            PRAKASH EXPLORES
          </p>
          <h1 className="mt-4 font-heading text-4xl text-[#f5f2e9]">
            Welcome back
          </h1>
          <p className="mt-3 text-sm text-white/55">
            Sign in to manage your travel journal.
          </p>
        </div>
        <AdminLoginForm />
      </div>
    </main>
  );
}
