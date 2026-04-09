import { Router } from "express";
import { listarChamadas, criarChamada, atualizarChamada } from "../controllers/chamadaController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

router.get("/", authMiddleware, listarChamadas);
router.post("/", authMiddleware, criarChamada);
router.patch("/:id", authMiddleware, atualizarChamada);

export default router;
