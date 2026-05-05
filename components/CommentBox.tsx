"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";

interface Comment {
  _id: string;
  content: string;
  author: { name: string; avatar?: string };
  createdAt: string;
}

export default function CommentBox({ postId }: { postId: string }) {
  const { user } = useAuth();
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetch(`/api/comments?postId=${postId}`)
      .then((r) => r.json())
      .then((d) => setComments(d.comments || []));
  }, [postId]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const res = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId, content: text }),
    });
    const data = await res.json();
    setComments((prev) => [...prev, data.comment]);
    setText("");
  };

  return (
    <div className="mt-8">
      <p style={{ color: "var(--gold)", letterSpacing: "0.2em", fontSize: "0.7rem" }} className="mb-4">✦ REFLECTIONS ({comments.length})</p>

      {comments.length === 0 && (
        <p style={{ color: "var(--muted)", fontStyle: "italic", fontSize: "0.9rem" }} className="mb-6">Be the first to leave a reflection...</p>
      )}

      <div className="flex flex-col gap-4 mb-8">
        {comments.map((c) => (
          <div key={c._id} style={{ borderLeft: "2px solid var(--border)", paddingLeft: "1rem" }}>
            <p style={{ color: "var(--gold)", fontSize: "0.8rem", letterSpacing: "0.05em" }} className="mb-1">{c.author.name}</p>
            <p style={{ color: "#c4bfb6", fontSize: "0.95rem", lineHeight: 1.7, fontStyle: "italic" }}>{c.content}</p>
          </div>
        ))}
      </div>

      {user ? (
        <form onSubmit={submit} className="flex gap-3">
          <input value={text} onChange={(e) => setText(e.target.value)}
            placeholder="Leave a reflection..."
            style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--cream)" }}
            className="flex-1 px-4 py-2 outline-none focus:border-amber-600 transition-colors placeholder:text-stone-600 text-sm" />
          <button type="submit"
            style={{ background: "var(--gold)", color: "#0f0e0c", fontWeight: 600, letterSpacing: "0.1em", fontSize: "0.75rem" }}
            className="px-5 py-2 hover:opacity-90 transition-opacity">
            POST
          </button>
        </form>
      ) : (
        <p style={{ color: "var(--muted)", fontStyle: "italic", fontSize: "0.85rem" }}>
          <a href="/login" style={{ color: "var(--gold)" }}>Sign in</a> to leave a reflection.
        </p>
      )}
    </div>
  );
}
