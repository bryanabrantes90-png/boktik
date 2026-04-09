import { Router } from "express";
import { listarStories, criarStory } from "../controllers/storyController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";

const router = Router();

router.get("/", listarStories);
router.post("/", authMiddleware, upload.single("story"), criarStory);

export default router;
