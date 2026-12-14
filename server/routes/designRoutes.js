import { Router } from "express";
import { generateDesignPrompt } from "../controllers/designController.js";

const router = Router();

// POST /api/design/generate
router.post("/generate", generateDesignPrompt);

export default router;
