import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { withAuth } from "@/middleware/auth";
import Post from "@/models/Post";

export async function GET(req: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const tag = searchParams.get("tag");
  const query = tag ? { published: true, tags: tag } : { published: true };
  const posts = await Post.find(query).populate("author", "name avatar").sort({ createdAt: -1 });
  return NextResponse.json({ posts });
}

export const POST = withAuth(async (req, user) => {
  await connectDB();
  const body = await req.json();
  const slug = body.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") + "-" + Date.now();
  const post = await Post.create({ ...body, slug, author: user.id });
  return NextResponse.json({ post }, { status: 201 });
});
