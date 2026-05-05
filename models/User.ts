import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  avatar: { type: String, default: "" },
  bio: { type: String, default: "" },
  role: { type: String, enum: ["reader", "author"], default: "reader" },
}, { timestamps: true });

export default mongoose.models.User || mongoose.model("User", UserSchema);
