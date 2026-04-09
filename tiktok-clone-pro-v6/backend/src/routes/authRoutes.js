import { Router } from "express";
import { cadastrar, login, meuPerfil } from "../controllers/authController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = Router();

router.post("/cadastro", cadastrar);
router.post("/login", login);
router.get("/me", authMiddleware, meuPerfil);

export default router;
