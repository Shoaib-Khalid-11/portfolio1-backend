import express from "express";
import {
  deleteMessage,
  getAllMessages,
  sendMessage,
} from "../controllers/messageController.js";
import { isAuthenticated } from "../middlewares/auth.js";
const router = express.Router();

router.get("/getall", getAllMessages);

router.post("/send", sendMessage);

router.delete("/delete/:id", isAuthenticated, deleteMessage);

export default router;
