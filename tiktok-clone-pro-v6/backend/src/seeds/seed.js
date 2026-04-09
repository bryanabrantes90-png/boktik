import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import conectarDB from "../config/db.js";
import Usuario from "../models/Usuario.js";
import Video from "../models/Video.js";

dotenv.config();

await conectarDB();

await Video.deleteMany({});
await Usuario.deleteMany({});

const senha = await bcrypt.hash("123456", 10);

const usuarios = await Usuario.insertMany([
  {
    nome: "bryan",
    email: "bryan@email.com",
    senha,
    avatar: "https://i.pravatar.cc/150?img=12",
    bio: "Criador de conteúdo"
  },
  {
    nome: "sofia",
    email: "sofia@email.com",
    senha,
    avatar: "https://i.pravatar.cc/150?img=32",
    bio: "Dança e trends"
  }
]);

await Video.insertMany([
  {
    usuario: usuarios[0]._id,
    descricao: "Meu primeiro vídeo 🔥",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnail: "https://dummyimage.com/400x700/000/fff&text=Video+1",
    musica: "Áudio original",
    curtidas: [usuarios[1]._id]
  },
  {
    usuario: usuarios[1]._id,
    descricao: "Trend top 😎",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    thumbnail: "https://dummyimage.com/400x700/111/fff&text=Video+2",
    musica: "Beat viral",
    curtidas: [usuarios[0]._id]
  }
]);

console.log("Seed executada com sucesso");
process.exit(0);