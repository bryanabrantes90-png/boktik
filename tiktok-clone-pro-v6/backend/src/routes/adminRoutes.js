import { Router } from "express";
import { dashboardAdmin, listarUsuariosAdmin } from "../controllers/adminController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import adminMiddleware from "../middlewares/adminMiddleware.js";

const router = Router();

router.get("/dashboard", authMiddleware, adminMiddleware, dashboardAdmin);
router.get("/usuarios", authMiddleware, adminMiddleware, listarUsuariosAdmin);

export default router;
