import { Router } from "express";
import { analyzeRepo, chat } from "../controllers/aiController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.post("/analyze-repo", protect, analyzeRepo);
router.post("/chat", protect, chat);

export default router;
