import mongoose from "mongoose";

const comentarioSchema = new mongoose.Schema(
  {
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    },
    video: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Video",
      required: true
    },
    texto: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Comentario", comentarioSchema);
