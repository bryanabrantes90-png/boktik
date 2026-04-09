import mongoose from "mongoose";

const storySchema = new mongoose.Schema(
  {
    usuario: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    },
    mediaUrl: { type: String, required: true },
    tipo: { type: String, enum: ["imagem", "video"], required: true },
    legenda: { type: String, default: "" },
    expiraEm: {
      type: Date,
      default: () => new Date(Date.now() + 24 * 60 * 60 * 1000)
    }
  },
  { timestamps: true }
);

export default mongoose.model("Story", storySchema);
