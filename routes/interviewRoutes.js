import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import { generateInterviewPrep } from "../controllers/interviewController.js";

const router = express.Router();

router.get(
  "/:jobId",

  authMiddleware,

  generateInterviewPrep
);

export default router;
