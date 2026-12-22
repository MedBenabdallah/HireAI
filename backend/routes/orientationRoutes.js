import express from "express";
import { suggestOrientation } from "../controllers/orientationController.js";

const router = express.Router();

// POST /api/orientation/suggest
router.post("/suggest", suggestOrientation);

export default router;
