import mongoose, { Schema } from "mongoose";

const PostSchema = new Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true },
  excerpt: { type: String },
  coverImage: { type: String, default: "" },
  author: { type: Schema.Types.ObjectId, ref: "User", required: true },
  tags: [{ type: String }],
  likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
  published: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.models.Post || mongoose.model("Post", PostSchema);
