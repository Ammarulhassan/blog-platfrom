import { notFound } from "next/navigation";
import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import CommentBox from "@/components/CommentBox";

export default async function SinglePostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  await connectDB();
  const post = await Post.findOne({ slug, published: true }).populate("author", "name avatar bio").lean();
  if (!post) notFound();
  const p = post as any;

  return (
    <article className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <p style={{ color: "var(--gold)", letterSpacing: "0.3em", fontSize: "0.7rem" }} className="mb-4">✦ POEM ✦</p>
        {p.coverImage && (
          <img src={p.coverImage} alt={p.title} className="w-full h-64 object-cover mb-6 grayscale" />
        )}
        <div className="flex gap-2 justify-center mb-4 flex-wrap">
          {p.tags.map((tag: string) => (
            <span key={tag} style={{ border: "1px solid var(--border)", color: "var(--gold)", fontSize: "0.65rem", letterSpacing: "0.15em" }}
              className="px-2 py-0.5">
              {tag.toUpperCase()}
            </span>
          ))}
        </div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", color: "var(--cream)", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", lineHeight: 1.2 }}
          className="mb-4">
          {p.title}
        </h1>
        <p style={{ color: "var(--muted)", fontSize: "0.85rem", letterSpacing: "0.08em" }}>
          By <span style={{ color: "var(--gold)" }}>{p.author.name}</span>
          {" · "}
          {new Date(p.createdAt).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" })}
        </p>
        <div className="gold-divider mt-6" />
      </div>

      {/* Content */}
      <div className="poetry-prose" dangerouslySetInnerHTML={{ __html: p.content }} />

      {/* Author bio */}
      {p.author.bio && (
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderLeft: "3px solid var(--gold)" }}
          className="mt-12 p-5">
          <p style={{ color: "var(--gold)", fontSize: "0.75rem", letterSpacing: "0.15em" }} className="mb-1">ABOUT THE AUTHOR</p>
          <p style={{ color: "var(--muted)", fontStyle: "italic", fontSize: "0.9rem", lineHeight: 1.7 }}>{p.author.bio}</p>
        </div>
      )}

      <div className="gold-divider mt-12 mb-8" />
      <CommentBox postId={String(p._id)} />
    </article>
  );
}
