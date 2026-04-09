import { Server } from "socket.io";

const salas = {};

export function configurarSocket(server) {
  const io = new Server(server, {
    cors: {
      origin: process.env.FRONTEND_URL?.split(",") || "*"
    }
  });

  io.on("connection", (socket) => {
    socket.on("entrar-chat", ({ room, nome }) => {
      socket.join(room);

      if (!salas[room]) {
        salas[room] = { users: 0 };
      }

      salas[room].users += 1;
      io.to(room).emit("chat-sistema", `${nome} entrou no chat`);
      io.to(room).emit("chat-viewers", salas[room].users + Math.floor(Math.random() * 30));
    });

    socket.on("mensagem-chat", ({ room, nome, texto }) => {
      io.to(room).emit("nova-mensagem", {
        nome,
        texto,
        hora: new Date().toLocaleTimeString()
      });
    });

    socket.on("private-message", (payload) => {
      io.emit("private-message-received", payload);
    });

    socket.on("disconnecting", () => {
      socket.rooms.forEach((room) => {
        if (salas[room]) {
          salas[room].users = Math.max(0, salas[room].users - 1);
          io.to(room).emit("chat-viewers", salas[room].users + Math.floor(Math.random() * 20));
        }
      });
    });
  });
}
