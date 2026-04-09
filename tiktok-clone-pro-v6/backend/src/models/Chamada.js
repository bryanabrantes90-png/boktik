import mongoose from "mongoose";

const chamadaSchema = new mongoose.Schema(
  {
    de: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    },
    para: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    },
    tipo: { type: String, enum: ["video", "audio"], default: "video" },
    status: { type: String, enum: ["tocando", "aceita", "encerrada", "perdida"], default: "tocando" }
  },
  { timestamps: true }
);

export default mongoose.model("Chamada", chamadaSchema);
