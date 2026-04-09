import { Router } from "express";
import { buscarUsuarios, seguirUsuario } from "../controllers/usuarioController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

router.get("/", buscarUsuarios);
router.patch("/:id/seguir", authMiddleware, seguirUsuario);

export default router;
