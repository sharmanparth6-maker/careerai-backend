import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import {
  applyJob,
  getMyApplications
} from "../controllers/applicationController.js";

const router = express.Router();

router.post("/apply", authMiddleware, applyJob);
router.get("/my-applications", authMiddleware, getMyApplications);

export default router;
