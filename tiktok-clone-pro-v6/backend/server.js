import dotenv from "dotenv";
import http from "http";
import app from "./src/app.js";
import conectarDB from "./src/config/db.js";
import { configurarSocket } from "./src/socket/socket.js";

dotenv.config();

const PORT = process.env.PORT || 3001;

await conectarDB();

const server = http.createServer(app);
configurarSocket(server);

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
