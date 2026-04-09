import Comentario from "../models/Comentario.js";

export async function listarComentarios(req, res, next) {
  try {
    const comentarios = await Comentario.find({ video: req.params.videoId })
      .populate("usuario", "nome avatar")
      .sort({ createdAt: -1 });

    res.json(comentarios);
  } catch (error) {
    next(error);
  }
}

export async function criarComentario(req, res, next) {
  try {
    const { texto, videoId } = req.body;

    if (!texto || !videoId) {
      return res.status(400).json({ message: "Texto e vídeo são obrigatórios" });
    }

    const comentario = await Comentario.create({
      usuario: req.usuario.id,
      video: videoId,
      texto
    });

    const comentarioPopulado = await Comentario.findById(comentario._id).populate("usuario", "nome avatar");
    res.status(201).json(comentarioPopulado);
  } catch (error) {
    next(error);
  }
}
