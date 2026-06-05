import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import { analyzeResume } from "../controllers/aiController.js";

const router = express.Router();

router.get(
  "/analyze-resume", authMiddleware, analyzeResume);

export default router;
