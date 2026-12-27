"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, LockKeyhole } from "lucide-react";

export default function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.get("username"),
          password: formData.get("password"),
        }),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(result.error ?? "Unable to sign in. Please try again.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-[#151a17]/90 p-6 shadow-2xl shadow-black/30 sm:p-8"
    >
      <label className="mb-2 block text-xs tracking-wide text-white/65" htmlFor="username">
        Admin username
      </label>
      <input
        id="username"
        name="username"
        type="text"
        autoComplete="username"
        required
        maxLength={128}
        className="admin-input mb-5"
      />

      <label className="mb-2 block text-xs tracking-wide text-white/65" htmlFor="password">
        Password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        maxLength={1024}
        className="admin-input"
      />

      {error && (
        <p role="alert" className="mt-4 rounded-lg border border-red-300/20 bg-red-950/30 px-3 py-2 text-sm text-red-200">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#c5a477] px-5 py-3 text-sm font-semibold text-[#101511] transition hover:bg-[#dfbd91] disabled:cursor-wait disabled:opacity-70"
      >
        <LockKeyhole size={16} aria-hidden="true" />
        {isSubmitting ? "Signing in..." : "Sign in"}
        {!isSubmitting && <ArrowRight size={16} aria-hidden="true" />}
      </button>
      <p className="mt-5 text-center text-xs leading-5 text-white/35">
        Admin access is protected by a private server session.
      </p>
    </form>
  );
}
