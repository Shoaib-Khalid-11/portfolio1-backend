import express from "express";
import {
  forgotPassword,
  getUser,
  getUserForPortfolio,
  login,
  logout,
  register,
  resetPassword,
  updatePassword,
} from "../controllers/userController.js";
import { isAuthenticated } from "../middlewares/auth.js";
const router = express.Router();
router.get("/logout", isAuthenticated, logout);
router.get("/me", isAuthenticated, getUser);
router.get("/me/portfolio", getUserForPortfolio);

router.post("/register", register);
router.post("/login", login);
router.post("/password/forgot", forgotPassword);

router.put("/update/me", isAuthenticated, getUser);
router.put("/update/password", isAuthenticated, updatePassword);
router.put("/password/reset/:token", resetPassword);

export default router;
