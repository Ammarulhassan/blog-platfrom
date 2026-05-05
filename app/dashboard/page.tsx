"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { IPost } from "@/types/post";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const [posts, setPosts] = useState<IPost[]>([]);

  useEffect(() => {
    if (!user) return;
    fetch("/api/posts/mine")
      .then((r) => r.json())
      .then((d) => setPosts(d.posts || []));
  }, [user]);

  if (loading) return (
    <div className="text-center py-20">
      <p style={{ color: "var(--gold)", letterSpacing: "0.2em", fontSize: "0.8rem" }}>✦ LOADING ✦</p>
    </div>
  );
  if (!user) {
    if (typeof window !== "undefined") window.location.href = "/login";
    return null;
  }

  return (
    <div>
      {/* Hero banner */}
      <div className="relative rounded-lg overflow-hidden mb-10" style={{ height: "220px" }}>
        <img
          src="https://images.unsplash.com/photo-1474932430478-367dbb6832c1?w=1200&q=80"
          alt="dashboard"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, var(--bg) 0%, transparent 60%)" }} />
        <div className="relative z-10 h-full flex flex-col justify-center px-8">
          <p style={{ color: "var(--gold)", letterSpacing: "0.3em", fontSize: "0.7rem" }} className="mb-2">✦ YOUR SPACE ✦</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", color: "var(--cream)", fontSize: "2rem" }}>
            Welcome, <em style={{ color: "var(--gold)" }}>{user.name}</em>
          </h1>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: "0.4rem" }}>
            {posts.length} poem{posts.length !== 1 ? "s" : ""} written
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <p style={{ color: "var(--gold)", letterSpacing: "0.2em", fontSize: "0.75rem" }}>✦ MY POEMS</p>
        <Link href="/dashboard/create"
          style={{ background: "var(--gold)", color: "#0f0e0c", fontWeight: 600, letterSpacing: "0.1em", fontSize: "0.8rem" }}
          className="px-5 py-2 hover:opacity-90 transition-opacity">
          + NEW POEM
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-16" style={{ border: "1px dashed var(--border)" }}>
          <p style={{ color: "var(--muted)", fontStyle: "italic" }}>No poems yet. Let your words flow.</p>
          <Link href="/dashboard/create" style={{ color: "var(--gold)" }} className="text-sm mt-2 inline-block hover:underline">
            Write your first poem →
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {posts.map((post) => (
            <div key={post._id}
              style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
              className="p-4 flex justify-between items-center hover:border-amber-700/50 transition-colors">
              <div className="flex items-center gap-4">
                {post.coverImage && (
                  <img src={post.coverImage} alt={post.title} className="w-12 h-12 object-cover grayscale" />
                )}
                <div>
                  <p style={{ fontFamily: "'Playfair Display', serif", color: "var(--cream)" }}>{post.title}</p>
                  <p style={{ color: post.published ? "var(--gold)" : "var(--muted)", fontSize: "0.75rem", letterSpacing: "0.1em" }}>
                    {post.published ? "● PUBLISHED" : "○ DRAFT"}
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Link href={`/dashboard/edit/${post._id}`} style={{ color: "var(--gold)", fontSize: "0.8rem", letterSpacing: "0.05em" }}>
                  EDIT
                </Link>
                <Link href={`/blog/${post.slug}`} style={{ color: "var(--muted)", fontSize: "0.8rem", letterSpacing: "0.05em" }}>
                  VIEW
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
