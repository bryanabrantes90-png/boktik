import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    },
    descricao: { type: String, required: true },
    videoUrl: { type: String, required: true },
    publicId: { type: String, default: "" },
    thumbnail: { type: String, default: "" },
    musica: { type: String, default: "Áudio original" },
    curtidas: [{ type: mongoose.Schema.Types.ObjectId, ref: "Usuario" }],
    visualizacoes: { type: Number, default: 0 },
    compartilhamentos: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model("Video", videoSchema);
