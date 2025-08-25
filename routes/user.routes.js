import express from "express";
import {
  login,
  logout,
  myProfile,
  register,
} from "../controllers/user.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/login", login);
router.post("/register", register);
router.get("/logout", logout);
router.get("/myprofile", isAuthenticated, myProfile);

export default router;
