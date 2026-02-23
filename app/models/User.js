import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  image: String,
  // --- Patreon Specific Fields ---
  isCreator: { type: Boolean, default: false },
  username: { type: String, unique: true, sparse: true }, 
  bio: String,
  profilePic: String,
  coverPic: String,
}, { timestamps: true });

export default mongoose.models.User || mongoose.model("User", UserSchema);