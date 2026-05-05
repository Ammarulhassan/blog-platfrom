import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { withAuth } from "@/middleware/auth";
import Comment from "@/models/Comment";

export async function GET(req: NextRequest) {
  await connectDB();
  const postId = new URL(req.url).searchParams.get("postId");
  const comments = await Comment.find({ post: postId }).populate("author", "name avatar").sort({ createdAt: 1 });
  return NextResponse.json({ comments });
}

export const POST = withAuth(async (req, user) => {
  await connectDB();
  const { postId, content } = await req.json();
  const comment = await Comment.create({ post: postId, author: user.id, content });
  await comment.populate("author", "name avatar");
  return NextResponse.json({ comment }, { status: 201 });
});
