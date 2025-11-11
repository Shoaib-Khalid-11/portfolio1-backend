import express from "express";
import { isAuthenticated } from "../middlewares/auth.js";
import {
  addNewApplication,
  deleteApplication,
  getAllApplications,
} from "../controllers/softwareApplicationController.js";

const router = express.Router();

router.get("/getall", getAllApplications);

router.post("/add", isAuthenticated, addNewApplication);

router.delete("/delete/:id", isAuthenticated, deleteApplication);

export default router;
