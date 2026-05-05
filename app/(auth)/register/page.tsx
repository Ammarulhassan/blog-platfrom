"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "reader" });
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) router.push(form.role === "author" ? "/dashboard" : "/blog");
    else {
      const d = await res.json();
      setError(d.error || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: "var(--bg)" }}>
      {/* Left — image panel */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center overflow-hidden"
        style={{ background: "var(--surface)" }}>
        <img
          src="https://images.unsplash.com/photo-1516414447565-b14be0adf13e?w=900&q=80"
          alt="writing"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="relative z-10 text-center px-12">
          <p style={{ color: "var(--gold)", letterSpacing: "0.3em", fontSize: "0.7rem" }} className="mb-4">✦ BEGIN ✦</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: "var(--cream)", fontSize: "2.2rem", lineHeight: 1.3 }}>
            "Fill your paper<br />with the breathings<br />of your heart"
          </h2>
          <p style={{ color: "var(--gold)", fontSize: "0.85rem", marginTop: "1rem" }}>— William Wordsworth</p>
          <div className="gold-divider mt-6" />
        </div>
      </div>

      {/* Right — form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <p style={{ color: "var(--gold)", letterSpacing: "0.3em", fontSize: "0.7rem" }} className="mb-3">✦ JOIN US ✦</p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", color: "var(--cream)", fontSize: "2rem" }}>Begin Your Journey</h1>
            <div className="gold-divider mt-4" />
          </div>
          {error && (
            <p style={{ background: "#2a1515", border: "1px solid #5a2020", color: "#f87171" }} className="text-sm px-4 py-3 mb-5 text-center">
              {error}
            </p>
          )}
          <form onSubmit={submit} className="flex flex-col gap-4">
            <input placeholder="Your name" required value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--cream)" }}
              className="px-4 py-3 outline-none focus:border-amber-600 transition-colors placeholder:text-stone-600" />
            <input type="email" placeholder="Email address" required value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--cream)" }}
              className="px-4 py-3 outline-none focus:border-amber-600 transition-colors placeholder:text-stone-600" />
            <input type="password" placeholder="Password" required value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--cream)" }}
              className="px-4 py-3 outline-none focus:border-amber-600 transition-colors placeholder:text-stone-600" />

            {/* Role selector */}
            <div>
              <p style={{ color: "var(--muted)", fontSize: "0.75rem", letterSpacing: "0.15em" }} className="mb-2">I AM A...</p>
              <div className="grid grid-cols-2 gap-3">
                {(["reader", "author"] as const).map((r) => (
                  <button key={r} type="button" onClick={() => setForm({ ...form, role: r })}
                    style={{
                      border: form.role === r ? "1px solid var(--gold)" : "1px solid var(--border)",
                      background: form.role === r ? "rgba(201,168,76,0.1)" : "var(--surface)",
                      color: form.role === r ? "var(--gold)" : "var(--muted)",
                      padding: "14px",
                      transition: "all 0.2s",
                    }}>
                    <p style={{ fontSize: "1.4rem", marginBottom: "4px" }}>{r === "reader" ? "📖" : "✍️"}</p>
                    <p style={{ fontFamily: "var(--font-playfair), serif", fontSize: "0.95rem", letterSpacing: "0.05em" }}>
                      {r === "reader" ? "Reader" : "Author"}
                    </p>
                    <p style={{ fontSize: "0.7rem", marginTop: "2px", letterSpacing: "0.05em" }}>
                      {r === "reader" ? "Explore poems" : "Write & publish"}
                    </p>
                  </button>
                ))}
              </div>
            </div>
            <button type="submit"
              style={{ background: "var(--gold)", color: "#0f0e0c", fontWeight: 600, letterSpacing: "0.15em", fontSize: "0.85rem" }}
              className="py-3 hover:opacity-90 transition-opacity mt-2">
              CREATE ACCOUNT
            </button>
          </form>
          <p className="mt-6 text-center text-sm" style={{ color: "var(--muted)" }}>
            Already a member?{" "}
            <Link href="/login" style={{ color: "var(--gold)" }} className="hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
