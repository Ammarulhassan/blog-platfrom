import Link from "next/link";
import { IPost } from "@/types/post";

export default function PostCard({ post }: { post: IPost }) {
  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
      className="p-6 hover:border-amber-700/50 transition-all duration-300 group">
      {post.coverImage && (
        <img src={post.coverImage} alt={post.title} className="w-full h-44 object-cover mb-4 grayscale group-hover:grayscale-0 transition-all duration-500" />
      )}
      <div className="flex gap-2 mb-3 flex-wrap">
        {post.tags.map((tag) => (
          <span key={tag} style={{ border: "1px solid var(--border)", color: "var(--gold)", fontSize: "0.65rem", letterSpacing: "0.15em" }}
            className="px-2 py-0.5">
            {tag.toUpperCase()}
          </span>
        ))}
      </div>
      <Link href={`/blog/${post.slug}`}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", color: "var(--cream)", fontSize: "1.25rem", lineHeight: 1.3 }}
          className="mb-2 group-hover:text-amber-300 transition-colors">
          {post.title}
        </h2>
      </Link>
      {post.excerpt && (
        <p style={{ color: "var(--muted)", fontStyle: "italic", fontSize: "0.9rem", lineHeight: 1.7 }} className="mb-4 line-clamp-2">
          {post.excerpt}
        </p>
      )}
      <div style={{ borderTop: "1px solid var(--border)", color: "var(--muted)", fontSize: "0.78rem", letterSpacing: "0.05em" }}
        className="flex items-center justify-between pt-3 mt-3">
        <span>{post.author.name}</span>
        <span>{new Date(post.createdAt).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })}</span>
        <span style={{ color: "var(--gold)" }}>♥ {post.likes.length}</span>
      </div>
    </div>
  );
}
