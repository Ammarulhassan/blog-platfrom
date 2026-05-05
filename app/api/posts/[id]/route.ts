import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { withAuth } from "@/middleware/auth";
import Post from "@/models/Post";

export async function GET(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const post = await Post.findById(id).populate("author", "name avatar bio");
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ post });
}

export const PUT = withAuth(async (req, user) => {
  await connectDB();
  const body = await req.json();
  const url = new URL(req.url);
  const id = url.pathname.split("/").at(-1);
  const post = await Post.findOneAndUpdate({ _id: id, author: user.id }, body, { new: true });
  if (!post) return NextResponse.json({ error: "Not found or unauthorized" }, { status: 404 });
  return NextResponse.json({ post });
});

export const DELETE = withAuth(async (req, user) => {
  await connectDB();
  const url = new URL(req.url);
  const id = url.pathname.split("/").at(-1);
  const post = await Post.findOneAndDelete({ _id: id, author: user.id });
  if (!post) return NextResponse.json({ error: "Not found or unauthorized" }, { status: 404 });
  return NextResponse.json({ message: "Deleted" });
});
