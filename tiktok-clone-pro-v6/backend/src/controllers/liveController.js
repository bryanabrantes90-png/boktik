import Live from "../models/Live.js";

export async function listarLives(req, res, next) {
  try {
    const lives = await Live.find()
      .populate("host", "nome avatar")
      .sort({ createdAt: -1 });

    res.json(lives);
  } catch (error) {
    next(error);
  }
}

export async function criarLive(req, res, next) {
  try {
    const { titulo } = req.body;

    if (!titulo) {
      return res.status(400).json({ message: "Título obrigatório" });
    }

    const live = await Live.create({
      host: req.usuario.id,
      titulo,
      status: "ao_vivo",
      viewersFake: Math.floor(Math.random() * 400) + 20
    });

    const livePopulada = await Live.findById(live._id).populate("host", "nome avatar");
    res.status(201).json(livePopulada);
  } catch (error) {
    next(error);
  }
}

export async function encerrarLive(req, res, next) {
  try {
    const live = await Live.findById(req.params.id);

    if (!live) {
      return res.status(404).json({ message: "Live não encontrada" });
    }

    if (live.host.toString() !== req.usuario.id && !req.usuario.isAdmin) {
      return res.status(403).json({ message: "Sem permissão" });
    }

    live.status = "encerrada";
    await live.save();

    res.json({ message: "Live encerrada" });
  } catch (error) {
    next(error);
  }
}
