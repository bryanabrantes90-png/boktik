import bcrypt from "bcryptjs";
import Usuario from "../models/Usuario.js";
import gerarToken from "../utils/gerarToken.js";

export async function cadastrar(req, res, next) {
  try {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
      return res.status(400).json({ message: "Preencha nome, email e senha" });
    }

    const existe = await Usuario.findOne({ email });
    if (existe) {
      return res.status(400).json({ message: "Email já cadastrado" });
    }

    const hash = await bcrypt.hash(senha, 10);

    const usuario = await Usuario.create({
      nome,
      email,
      senha: hash,
      isAdmin: email === process.env.ADMIN_EMAIL
    });

    const token = gerarToken(usuario);

    res.status(201).json({
      message: "Usuário cadastrado com sucesso",
      token,
      usuario: {
        id: usuario._id,
        nome: usuario.nome,
        email: usuario.email,
        avatar: usuario.avatar,
        bio: usuario.bio,
        isAdmin: usuario.isAdmin
      }
    });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, senha } = req.body;

    const usuario = await Usuario.findOne({ email });
    if (!usuario) {
      return res.status(400).json({ message: "Email ou senha inválidos" });
    }

    const senhaOk = await bcrypt.compare(senha, usuario.senha);
    if (!senhaOk) {
      return res.status(400).json({ message: "Email ou senha inválidos" });
    }

    const token = gerarToken(usuario);

    res.json({
      message: "Login realizado com sucesso",
      token,
      usuario: {
        id: usuario._id,
        nome: usuario.nome,
        email: usuario.email,
        avatar: usuario.avatar,
        bio: usuario.bio,
        isAdmin: usuario.isAdmin
      }
    });
  } catch (error) {
    next(error);
  }
}

export async function meuPerfil(req, res, next) {
  try {
    const usuario = await Usuario.findById(req.usuario.id)
      .select("-senha")
      .populate("seguidores", "nome avatar")
      .populate("seguindo", "nome avatar")
      .populate("videosSalvos", "videoUrl descricao");

    res.json(usuario);
  } catch (error) {
    next(error);
  }
}
