import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import { saveJob, getSavedJobs } from "../controllers/savedJobController.js";

const router = express.Router();

// SAVE JOB
router.post(
  "/save",

  authMiddleware,

  saveJob
);

// GET SAVED JOBS
router.get(
  "/my-saved-jobs",

  authMiddleware,

  getSavedJobs
);

export default router;
