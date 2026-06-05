import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import upload from "../middleware/uploadMiddleware.js";

import { uploadResume } from "../controllers/userController.js";

const router = express.Router();

router.post(
  "/upload-resume",

  authMiddleware,

  upload.single("resume"),

  uploadResume
);

export default router;
