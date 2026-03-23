import express from "express";
import { loginAccount, logout, registerAccount } from "../controllers/user.controller.js";

const router = express.Router();

//register user
router.route("/register").post(registerAccount);

//login user
router.route("/login").post(loginAccount);

//logout user
router.route("/logout").post(logout)

export default router;