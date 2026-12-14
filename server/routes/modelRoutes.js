import { Router } from "express";
import { getModelHealth } from "../controllers/modelController.js";

const router = Router();
router.get("/health", getModelHealth);
export default router;
