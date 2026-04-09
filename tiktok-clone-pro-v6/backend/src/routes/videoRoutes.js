import { Router } from "express";
import {
  listarVideos,
  criarVideo,
  curtirVideo,
  salvarVideo,
  compartilharVideo,
  listarPorUsuario
} from "../controllers/videoController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";

const router = Router();

router.get("/", listarVideos);
router.get("/usuario/:usuarioId", listarPorUsuario);
router.post("/", authMiddleware, upload.single("video"), criarVideo);
router.patch("/:id/curtir", authMiddleware, curtirVideo);
router.patch("/:id/salvar", authMiddleware, salvarVideo);
router.patch("/:id/compartilhar", authMiddleware, compartilharVideo);

export default router;
