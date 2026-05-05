import { NextRequest, NextResponse } from "next/server";
import { withAuth } from "@/middleware/auth";
import cloudinary from "@/lib/cloudinary";

export const POST = withAuth(async (req) => {
  const formData = await req.formData();
  const file = formData.get("file") as File;
  if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 });

  const buffer = Buffer.from(await file.arrayBuffer());
  const result = await new Promise<any>((resolve, reject) => {
    cloudinary.uploader.upload_stream({ folder: "blog" }, (err, res) => {
      if (err) reject(err);
      else resolve(res);
    }).end(buffer);
  });

  return NextResponse.json({ url: result.secure_url });
});
