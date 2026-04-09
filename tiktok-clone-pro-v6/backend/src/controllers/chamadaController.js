import Chamada from "../models/Chamada.js";

export async function listarChamadas(req, res, next) {
  try {
    const chamadas = await Chamada.find({
      $or: [
        { de: req.usuario.id },
        { para: req.usuario.id }
      ]
    })
      .populate("de", "nome avatar")
      .populate("para", "nome avatar")
      .sort({ createdAt: -1 });

    res.json(chamadas);
  } catch (error) {
    next(error);
  }
}

export async function criarChamada(req, res, next) {
  try {
    const { para, tipo } = req.body;

    if (!para) {
      return res.status(400).json({ message: "Usuário de destino obrigatório" });
    }

    const chamada = await Chamada.create({
      de: req.usuario.id,
      para,
      tipo: tipo || "video",
      status: "tocando"
    });

    const populada = await Chamada.findById(chamada._id)
      .populate("de", "nome avatar")
      .populate("para", "nome avatar");

    res.status(201).json(populada);
  } catch (error) {
    next(error);
  }
}

export async function atualizarChamada(req, res, next) {
  try {
    const chamada = await Chamada.findById(req.params.id);

    if (!chamada) {
      return res.status(404).json({ message: "Chamada não encontrada" });
    }

    chamada.status = req.body.status || chamada.status;
    await chamada.save();

    res.json({ message: "Chamada atualizada", status: chamada.status });
  } catch (error) {
    next(error);
  }
}
