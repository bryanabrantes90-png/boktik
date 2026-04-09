import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import videoRoutes from "./routes/videoRoutes.js";
import comentarioRoutes from "./routes/comentarioRoutes.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import storyRoutes from "./routes/storyRoutes.js";
import liveRoutes from "./routes/liveRoutes.js";
import mensagemRoutes from "./routes/mensagemRoutes.js";
import chamadaRoutes from "./routes/chamadaRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL?.split(",") || "*"
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API TikTok Clone V6 funcionando" });
});

app.use("/auth", authRoutes);
app.use("/videos", videoRoutes);
app.use("/comentarios", comentarioRoutes);
app.use("/usuarios", usuarioRoutes);
app.use("/stories", storyRoutes);
app.use("/lives", liveRoutes);
app.use("/mensagens", mensagemRoutes);
app.use("/chamadas", chamadaRoutes);
app.use("/admin", adminRoutes);

app.use(errorHandler);

export default app;
