import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    avatar: {
      type: String,
    },
  },
  { timestamps: true }
);

// Pre-save hook to generate avatar from name
userSchema.pre("save", function () {
  if (!this.avatar && this.username) {
    // Get first two letters and convert to uppercase
    const initials = this.username.slice(0, 2).toUpperCase();
    this.avatar = initials;
  }
  
});

export const User = mongoose.model("User", userSchema);
