import { Router } from "express";
import { listarConversas, enviarMensagem } from "../controllers/mensagemController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

router.get("/", authMiddleware, listarConversas);
router.post("/", authMiddleware, enviarMensagem);

export default router;
