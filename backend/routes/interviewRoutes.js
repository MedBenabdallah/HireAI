import express from "express";
import {
  startInterview,
  answerQuestion,
} from "../controllers/interviewController.js";

const router = express.Router();

// POST /api/interview/start
router.post("/start", startInterview);

// POST /api/interview/answer
router.post("/answer", answerQuestion);

export default router;
