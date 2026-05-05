import { connectDB } from "@/lib/db";
import Post from "@/models/Post";
import PostCard from "@/components/PostCard";
import { IPost } from "@/types/post";

export default async function BlogPage() {
  await connectDB();
  const posts = await Post.find({ published: true }).populate("author", "name avatar").sort({ createdAt: -1 }).lean();

  return (
    <div>
      <div className="text-center mb-12">
        <p style={{ color: "var(--gold)", letterSpacing: "0.3em", fontSize: "0.7rem" }} className="mb-3">✦ COLLECTION ✦</p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", color: "var(--cream)", fontSize: "2.5rem" }}>All Poems</h1>
        <div className="gold-divider mt-4" />
      </div>
      {posts.length === 0 ? (
        <div className="text-center py-20">
          <p style={{ color: "var(--muted)", fontStyle: "italic", fontSize: "1.1rem" }}>No poems yet. Be the first to write one.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => <PostCard key={String(post._id)} post={post as unknown as IPost} />)}
        </div>
      )}
    </div>
  );
}
