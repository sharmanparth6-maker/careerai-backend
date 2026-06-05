import express from "express";

import {
  saveResumeBuilder,
  getResumeBuilder,
} from "../controllers/resumeBuilderController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/save",
  authMiddleware,
  saveResumeBuilder
);

router.get(
  "/get",
 authMiddleware,
  getResumeBuilder
);

export default router;