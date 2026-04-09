import mongoose from "mongoose";

const mensagemSchema = new mongoose.Schema(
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
    texto: { type: String, required: true },
    lida: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Mensagem", mensagemSchema);
