import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { withAuth } from "@/middleware/auth";
import Post from "@/models/Post";

export const POST = withAuth(async (req, user) => {
  await connectDB();
  const { postId } = await req.json();
  const post = await Post.findById(postId);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const liked = post.likes.includes(user.id);
  liked ? post.likes.pull(user.id) : post.likes.push(user.id);
  await post.save();
  return NextResponse.json({ likes: post.likes.length, liked: !liked });
});
