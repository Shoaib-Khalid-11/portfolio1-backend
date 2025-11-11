import express from "express";
import { isAuthenticated } from "../middlewares/auth.js";
import {
  addNewSkill,
  deleteSkill,
  getAllSkills,
  updateSkill,
} from "../controllers/skillController.js";

const router = express.Router();
router.get("/getall", getAllSkills);

router.post("/add", isAuthenticated, addNewSkill);

router.delete("/delete/:id", isAuthenticated, deleteSkill);

router.put("/update/:id", isAuthenticated, updateSkill);

export default router;
