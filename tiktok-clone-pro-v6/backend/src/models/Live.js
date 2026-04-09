import mongoose from "mongoose";

const liveSchema = new mongoose.Schema(
  {
    host: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Usuario",
      required: true
    },
    titulo: { type: String, required: true },
    status: { type: String, enum: ["ao_vivo", "encerrada"], default: "ao_vivo" },
    viewersFake: { type: Number, default: 12 }
  },
  { timestamps: true }
);

export default mongoose.model("Live", liveSchema);
