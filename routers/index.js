import express from "express";
import userRouters from "./userRouters.js";
import messageRouters from "./messageRouters.js";
import timelineRouters from "./timelineRouters.js";
import softwareApplicationRouters from "./softwareApplicationRouters.js";
import skillRouters from "./skillRouters.js";
import projectRouters from "./projectRouters.js";
const router = express.Router();

router.use("/user", userRouters);
router.use("/message", messageRouters);
router.use("/timeline", timelineRouters);
router.use("/softwareapplication", softwareApplicationRouters);
router.use("/skill", skillRouters);
router.use("/project", projectRouters);

export default router;
