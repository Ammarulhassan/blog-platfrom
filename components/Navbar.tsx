"use client";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

export default function Navbar() {
  const { user, loading, logout } = useAuth();

  return (
    <nav style={{ borderBottom: "1px solid var(--border)", background: "var(--surface)" }}
      className="px-6 py-4 flex items-center justify-between">
      <Link href="/" className="flex flex-col leading-tight">
        <span style={{ fontFamily: "'Playfair Display', serif", color: "var(--gold)", fontSize: "1.4rem", fontWeight: 700, letterSpacing: "0.05em" }}>
          Waraq
        </span>
        <span style={{ color: "var(--muted)", fontSize: "0.65rem", letterSpacing: "0.2em" }}>ورق · A POETRY JOURNAL</span>
      </Link>

      <div className="flex gap-6 items-center text-sm" style={{ color: "var(--muted)" }}>
        <Link href="/blog" className="hover:text-amber-300 transition-colors" style={{ letterSpacing: "0.1em" }}>POEMS</Link>
        {!loading && (
          user ? (
            <>
              <Link href="/dashboard" className="hover:text-amber-300 transition-colors" style={{ letterSpacing: "0.1em" }}>DASHBOARD</Link>
              <button onClick={logout} className="hover:text-red-400 transition-colors" style={{ letterSpacing: "0.1em" }}>LOGOUT</button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-amber-300 transition-colors" style={{ letterSpacing: "0.1em" }}>LOGIN</Link>
              <Link href="/register"
                style={{ border: "1px solid var(--gold)", color: "var(--gold)", padding: "6px 16px", letterSpacing: "0.1em" }}
                className="hover:bg-amber-900/30 transition-colors">
                WRITE
              </Link>
            </>
          )
        )}
      </div>
    </nav>
  );
}
