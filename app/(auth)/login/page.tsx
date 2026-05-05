"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) router.push("/dashboard");
    else setError("Invalid credentials");
  };

  return (
    <div className="min-h-screen flex" style={{ background: "var(--bg)" }}>
      {/* Left — image panel */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center overflow-hidden"
        style={{ background: "var(--surface)" }}>
        <img
          src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900&q=80"
          alt="poetry"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 text-center px-12">
          <p style={{ color: "var(--gold)", letterSpacing: "0.3em", fontSize: "0.7rem" }} className="mb-4">✦ WARAQ ✦</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: "var(--cream)", fontSize: "2.2rem", lineHeight: 1.3 }}>
            "Poetry is when an<br />emotion has found<br />its thought"
          </h2>
          <p style={{ color: "var(--gold)", fontSize: "0.85rem", marginTop: "1rem" }}>— Robert Frost</p>
          <div className="gold-divider mt-6" />
        </div>
      </div>

      {/* Right — form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <p style={{ color: "var(--gold)", letterSpacing: "0.3em", fontSize: "0.7rem" }} className="mb-3">✦ WELCOME BACK ✦</p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", color: "var(--cream)", fontSize: "2rem" }}>Sign In</h1>
            <div className="gold-divider mt-4" />
          </div>
          {error && (
            <p style={{ background: "#2a1515", border: "1px solid #5a2020", color: "#f87171" }} className="text-sm px-4 py-3 mb-5 text-center">
              {error}
            </p>
          )}
          <form onSubmit={submit} className="flex flex-col gap-4">
            <input type="email" placeholder="Email address" required value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--cream)" }}
              className="px-4 py-3 outline-none focus:border-amber-600 transition-colors placeholder:text-stone-600" />
            <input type="password" placeholder="Password" required value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--cream)" }}
              className="px-4 py-3 outline-none focus:border-amber-600 transition-colors placeholder:text-stone-600" />
            <button type="submit"
              style={{ background: "var(--gold)", color: "#0f0e0c", fontWeight: 600, letterSpacing: "0.15em", fontSize: "0.85rem" }}
              className="py-3 hover:opacity-90 transition-opacity mt-2">
              ENTER
            </button>
          </form>
          <p className="mt-6 text-center text-sm" style={{ color: "var(--muted)" }}>
            New here?{" "}
            <Link href="/register" style={{ color: "var(--gold)" }} className="hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
