"use client";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Editor from "@/components/Editor";

export default function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [id, setId] = useState("");
  const [form, setForm] = useState({ title: "", excerpt: "", content: "", tags: "", coverImage: "", published: false });
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.resolve(params).then(({ id: resolvedId }) => {
      setId(resolvedId);
      fetch(`/api/posts/${resolvedId}`)
      .then((r) => r.json())
      .then(({ post }) => {
        setForm({ title: post.title, excerpt: post.excerpt || "", content: post.content, tags: post.tags.join(", "), coverImage: post.coverImage || "", published: post.published });
        if (post.coverImage) setPreview(post.coverImage);
        setLoading(false);
      });
    });
  }, []);

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    setForm((f) => ({ ...f, coverImage: data.url }));
    setUploading(false);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch(`/api/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean) }),
    });
    router.push("/dashboard");
  };

  const deletePost = async () => {
    if (!confirm("Delete this poem?")) return;
    await fetch(`/api/posts/${id}`, { method: "DELETE" });
    router.push("/dashboard");
  };

  if (loading) return <p style={{ color: "var(--muted)" }} className="text-center py-20">Loading...</p>;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <p style={{ color: "var(--gold)", letterSpacing: "0.3em", fontSize: "0.7rem" }} className="mb-3">✦ EDIT ✦</p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", color: "var(--cream)", fontSize: "2rem" }}>Edit Poem</h1>
        <div className="gold-divider mt-4" />
      </div>

      <form onSubmit={submit} className="flex flex-col gap-5">
        {/* Cover Image */}
        <div>
          <p style={{ color: "var(--muted)", fontSize: "0.75rem", letterSpacing: "0.15em" }} className="mb-2">COVER IMAGE</p>
          <div
            onClick={() => fileRef.current?.click()}
            style={{ border: "1px dashed var(--border)", background: "var(--surface)", cursor: "pointer", minHeight: "160px" }}
            className="relative flex items-center justify-center overflow-hidden hover:border-amber-700 transition-colors">
            {preview ? (
              <>
                <img src={preview} alt="cover" className="w-full h-48 object-cover" />
                {uploading && (
                  <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.6)" }}>
                    <p style={{ color: "var(--gold)", letterSpacing: "0.1em", fontSize: "0.8rem" }}>UPLOADING...</p>
                  </div>
                )}
                <div className="absolute bottom-2 right-2" style={{ background: "rgba(0,0,0,0.7)", padding: "4px 10px" }}>
                  <p style={{ color: "var(--gold)", fontSize: "0.7rem", letterSpacing: "0.1em" }}>CLICK TO CHANGE</p>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <p style={{ fontSize: "2rem" }}>🖼️</p>
                <p style={{ color: "var(--muted)", fontSize: "0.8rem", marginTop: "0.5rem" }}>Click to upload cover image</p>
              </div>
            )}
          </div>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleCoverUpload} />
        </div>

        <input placeholder="Title of your poem" required value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--cream)", fontFamily: "'Playfair Display', serif", fontSize: "1.3rem" }}
          className="px-4 py-3 outline-none focus:border-amber-600 transition-colors placeholder:text-stone-600" />

        <input placeholder="A short excerpt or subtitle..." value={form.excerpt}
          onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
          style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--cream)" }}
          className="px-4 py-3 outline-none focus:border-amber-600 transition-colors placeholder:text-stone-600 text-sm" />

        <input placeholder="Tags: love, nature, urdu..." value={form.tags}
          onChange={(e) => setForm({ ...form, tags: e.target.value })}
          style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--cream)" }}
          className="px-4 py-3 outline-none focus:border-amber-600 transition-colors placeholder:text-stone-600 text-sm" />

        <div>
          <p style={{ color: "var(--muted)", fontSize: "0.75rem", letterSpacing: "0.15em" }} className="mb-2">CONTENT</p>
          <Editor content={form.content} onChange={(val) => setForm({ ...form, content: val })} />
        </div>

        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={form.published}
            onChange={(e) => setForm({ ...form, published: e.target.checked })}
            className="accent-amber-500 w-4 h-4" />
          <span style={{ color: "var(--muted)", fontSize: "0.85rem", letterSpacing: "0.1em" }}>PUBLISHED</span>
        </label>

        <div className="flex gap-3">
          <button type="submit" disabled={uploading}
            style={{ background: uploading ? "var(--border)" : "var(--gold)", color: "#0f0e0c", fontWeight: 600, letterSpacing: "0.15em", fontSize: "0.85rem" }}
            className="flex-1 py-3 hover:opacity-90 transition-opacity">
            {uploading ? "UPLOADING..." : "UPDATE POEM"}
          </button>
          <button type="button" onClick={deletePost}
            style={{ border: "1px solid #5a2020", color: "#f87171", letterSpacing: "0.1em", fontSize: "0.8rem" }}
            className="px-6 py-3 hover:bg-red-950/30 transition-colors">
            DELETE
          </button>
        </div>
      </form>
    </div>
  );
}
