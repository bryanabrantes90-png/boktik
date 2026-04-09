import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    senha: { type: String, required: true },
    avatar: { type: String, default: "https://i.pravatar.cc/150?img=12" },
    bio: { type: String, default: "Criador de conteúdo" },
    isAdmin: { type: Boolean, default: false },
    seguindo: [{ type: mongoose.Schema.Types.ObjectId, ref: "Usuario" }],
    seguidores: [{ type: mongoose.Schema.Types.ObjectId, ref: "Usuario" }],
    videosSalvos: [{ type: mongoose.Schema.Types.ObjectId, ref: "Video" }]
  },
  { timestamps: true }
);

export default mongoose.model("Usuario", usuarioSchema);
