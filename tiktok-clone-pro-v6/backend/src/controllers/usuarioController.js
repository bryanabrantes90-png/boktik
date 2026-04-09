import Usuario from "../models/Usuario.js";

export async function buscarUsuarios(req, res, next) {
  try {
    const { busca = "" } = req.query;

    const usuarios = await Usuario.find({
      nome: { $regex: busca, $options: "i" }
    }).select("nome avatar bio seguidores");

    res.json(usuarios);
  } catch (error) {
    next(error);
  }
}

export async function seguirUsuario(req, res, next) {
  try {
    const usuarioLogado = await Usuario.findById(req.usuario.id);
    const alvo = await Usuario.findById(req.params.id);

    if (!usuarioLogado || !alvo) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }

    if (usuarioLogado._id.toString() === alvo._id.toString()) {
      return res.status(400).json({ message: "Você não pode seguir a si mesmo" });
    }

    const jaSegue = usuarioLogado.seguindo.some((id) => id.toString() === alvo._id.toString());

    if (jaSegue) {
      usuarioLogado.seguindo = usuarioLogado.seguindo.filter((id) => id.toString() !== alvo._id.toString());
      alvo.seguidores = alvo.seguidores.filter((id) => id.toString() !== usuarioLogado._id.toString());
    } else {
      usuarioLogado.seguindo.push(alvo._id);
      alvo.seguidores.push(usuarioLogado._id);
    }

    await usuarioLogado.save();
    await alvo.save();

    res.json({ message: jaSegue ? "Deixou de seguir" : "Agora está seguindo" });
  } catch (error) {
    next(error);
  }
}
