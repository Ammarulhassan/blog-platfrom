import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { withAuth } from "@/middleware/auth";
import Post from "@/models/Post";

export const GET = withAuth(async (_req, user) => {
  await connectDB();
  const posts = await Post.find({ author: user.id }).sort({ createdAt: -1 });
  return NextResponse.json({ posts });
});
