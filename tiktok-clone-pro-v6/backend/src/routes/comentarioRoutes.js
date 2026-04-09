import { Router } from "express";
import { listarComentarios, criarComentario } from "../controllers/comentarioController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

router.get("/:videoId", listarComentarios);
router.post("/", authMiddleware, criarComentario);

export default router;
