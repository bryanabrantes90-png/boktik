import { Router } from "express";
import { listarLives, criarLive, encerrarLive } from "../controllers/liveController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

router.get("/", listarLives);
router.post("/", authMiddleware, criarLive);
router.patch("/:id/encerrar", authMiddleware, encerrarLive);

export default router;
