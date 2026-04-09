import Mensagem from "../models/Mensagem.js";

export async function listarConversas(req, res, next) {
  try {
    const mensagens = await Mensagem.find({
      $or: [
        { de: req.usuario.id },
        { para: req.usuario.id }
      ]
    })
      .populate("de", "nome avatar")
      .populate("para", "nome avatar")
      .sort({ createdAt: -1 });

    res.json(mensagens);
  } catch (error) {
    next(error);
  }
}

export async function enviarMensagem(req, res, next) {
  try {
    const { para, texto } = req.body;

    if (!para || !texto) {
      return res.status(400).json({ message: "Destino e texto obrigatórios" });
    }

    const mensagem = await Mensagem.create({
      de: req.usuario.id,
      para,
      texto
    });

    const populada = await Mensagem.findById(mensagem._id)
      .populate("de", "nome avatar")
      .populate("para", "nome avatar");

    res.status(201).json(populada);
  } catch (error) {
    next(error);
  }
}
