import Usuario from "../models/Usuario.js";
import Video from "../models/Video.js";
import Story from "../models/Story.js";
import Live from "../models/Live.js";
import Mensagem from "../models/Mensagem.js";
import Chamada from "../models/Chamada.js";

export async function dashboardAdmin(req, res, next) {
  try {
    const [usuarios, videos, stories, lives, mensagens, chamadas] = await Promise.all([
      Usuario.countDocuments(),
      Video.countDocuments(),
      Story.countDocuments(),
      Live.countDocuments(),
      Mensagem.countDocuments(),
      Chamada.countDocuments()
    ]);

    res.json({ usuarios, videos, stories, lives, mensagens, chamadas });
  } catch (error) {
    next(error);
  }
}

export async function listarUsuariosAdmin(req, res, next) {
  try {
    const usuarios = await Usuario.find().select("nome email avatar isAdmin createdAt");
    res.json(usuarios);
  } catch (error) {
    next(error);
  }
}
