import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";
import Video from "../models/Video.js";
import Usuario from "../models/Usuario.js";

function uploadBuffer(buffer, resourceType = "video", folder = "videotok") {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { resource_type: resourceType, folder },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    streamifier.createReadStream(buffer).pipe(stream);
  });
}

export async function listarVideos(req, res, next) {
  try {
    const videos = await Video.find()
      .populate("usuario", "nome avatar")
      .sort({ createdAt: -1 });

    res.json(videos);
  } catch (error) {
    next(error);
  }
}

export async function criarVideo(req, res, next) {
  try {
    const { descricao, musica } = req.body;

    if (!descricao) {
      return res.status(400).json({ message: "Descrição obrigatória" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Arquivo de vídeo obrigatório" });
    }

    const uploadResult = await uploadBuffer(req.file.buffer, "video", "videotok/videos");

    const novoVideo = await Video.create({
      usuario: req.usuario.id,
      descricao,
      musica: musica || "Áudio original",
      videoUrl: uploadResult.secure_url,
      publicId: uploadResult.public_id,
      thumbnail: uploadResult.secure_url
    });

    const videoPopulado = await Video.findById(novoVideo._id).populate("usuario", "nome avatar");
    res.status(201).json(videoPopulado);
  } catch (error) {
    next(error);
  }
}

export async function curtirVideo(req, res, next) {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: "Vídeo não encontrado" });

    const jaCurtiu = video.curtidas.some((id) => id.toString() === req.usuario.id);

    if (jaCurtiu) {
      video.curtidas = video.curtidas.filter((id) => id.toString() !== req.usuario.id);
    } else {
      video.curtidas.push(req.usuario.id);
    }

    await video.save();

    res.json({
      message: jaCurtiu ? "Curtida removida" : "Vídeo curtido",
      totalCurtidas: video.curtidas.length
    });
  } catch (error) {
    next(error);
  }
}

export async function salvarVideo(req, res, next) {
  try {
    const usuario = await Usuario.findById(req.usuario.id);
    const existe = usuario.videosSalvos.some((id) => id.toString() === req.params.id);

    if (existe) {
      usuario.videosSalvos = usuario.videosSalvos.filter((id) => id.toString() !== req.params.id);
    } else {
      usuario.videosSalvos.push(req.params.id);
    }

    await usuario.save();

    res.json({
      message: existe ? "Vídeo removido dos salvos" : "Vídeo salvo",
      totalSalvos: usuario.videosSalvos.length
    });
  } catch (error) {
    next(error);
  }
}

export async function compartilharVideo(req, res, next) {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: "Vídeo não encontrado" });

    video.compartilhamentos += 1;
    await video.save();

    res.json({
      message: "Vídeo compartilhado",
      shareUrl: `${process.env.FRONTEND_URL?.split(",")[0] || "http://127.0.0.1:5500"}/index.html?video=${video._id}`,
      totalCompartilhamentos: video.compartilhamentos
    });
  } catch (error) {
    next(error);
  }
}

export async function listarPorUsuario(req, res, next) {
  try {
    const videos = await Video.find({ usuario: req.params.usuarioId })
      .populate("usuario", "nome avatar")
      .sort({ createdAt: -1 });

    res.json(videos);
  } catch (error) {
    next(error);
  }
}
