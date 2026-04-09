import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";
import Story from "../models/Story.js";

function uploadBuffer(buffer, resourceType = "image", folder = "videotok/stories") {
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

export async function listarStories(req, res, next) {
  try {
    const agora = new Date();
    await Story.deleteMany({ expiraEm: { $lt: agora } });

    const stories = await Story.find({ expiraEm: { $gt: agora } })
      .populate("usuario", "nome avatar")
      .sort({ createdAt: -1 });

    res.json(stories);
  } catch (error) {
    next(error);
  }
}

export async function criarStory(req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Arquivo obrigatório" });
    }

    const tipo = req.file.mimetype.startsWith("video/") ? "video" : "image";
    const storyTipo = tipo === "video" ? "video" : "imagem";

    const uploadResult = await uploadBuffer(req.file.buffer, tipo, "videotok/stories");

    const story = await Story.create({
      usuario: req.usuario.id,
      mediaUrl: uploadResult.secure_url,
      tipo: storyTipo,
      legenda: req.body.legenda || ""
    });

    const storyPopulado = await Story.findById(story._id).populate("usuario", "nome avatar");
    res.status(201).json(storyPopulado);
  } catch (error) {
    next(error);
  }
}
