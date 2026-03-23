import asyncHandler from "express-async-handler";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";


const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "300d",
  });
};

//register user
export const registerAccount = asyncHandler(async (req, res) => {
  const { username, email, password, confirmPassword } = req.body;

  // 🔴 validation
  if (!username || !email || !password || !confirmPassword) {
    res.status(400);
    throw new Error("All fields are required");
  }

  if (password !== confirmPassword) {
    res.status(400);
    throw new Error("Passwords do not match");
  }

  if (password.length < 6) {
    res.status(400);
    throw new Error("Password must be at least 6 characters");
  }

  // 🔴 check user exists
  const exist = await User.findOne({
    $or: [{ email }, { username }],
  });

  if (exist) {
    res.status(400);
    throw new Error("User already exists");
  }

  // 🔴 hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // 🔥 create user (avatar auto from schema)
  const user = new User({
    username: username.trim(),
    email: email.toLowerCase().trim(),
    password: hashedPassword,
  });

  await user.save();

  // 🔴 response
  res.status(201).json({
    success: true,
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      avatar: user.avatar, // ✅ comes from pre-save hook
    },
    token: generateToken(user._id),
  });
});

//login user
export const loginAccount = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      msg: "Email and password are required",
    });
  }

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    return res.status(401).json({
      msg: "User not found",
    });
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.password);

  if (!isPasswordCorrect) {
    return res.status(401).json({
      msg: "Invalid credentials",
    });
  }

  const { password: _, ...userData } = user.toObject();

  return res.status(200).json({
    msg: "Login successful",
    token: generateToken(user._id),
    user: {
      ...userData,
      avatar: user.avatar, // ✅ important
    },
  });
});

// LOGOUT
export const logout = asyncHandler(async (req, res) => {
  res.cookie("jwt", "", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    expires: new Date(0),
  });

  res.status(200).json({ message: "Logged out successfully" });
});