import { getUsuario, initTheme } from "./api.js";

const socket = io("http://localhost:3001");
const roomInput = document.getElementById("room");
const entrarRoom = document.getElementById("entrarRoom");
const chatMensagens = document.getElementById("chatMensagens");
const chatForm = document.getElementById("chatForm");
const chatTexto = document.getElementById("chatTexto");
const viewers = document.getElementById("viewers");

let roomAtual = "live-geral";

function addMensagem(html) {
  const div = document.createElement("div");
  div.className = "chat-item";
  div.innerHTML = html;
  chatMensagens.appendChild(div);
  chatMensagens.scrollTop = chatMensagens.scrollHeight;
}

entrarRoom?.addEventListener("click", () => {
  const usuario = getUsuario();
  const nome = usuario?.nome || "Visitante";
  roomAtual = roomInput.value || "live-geral";

  socket.emit("entrar-chat", {
    room: roomAtual,
    nome
  });

  addMensagem(`<strong>Sistema:</strong> entrou na sala <b>${roomAtual}</b>`);
});

chatForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const usuario = getUsuario();
  const nome = usuario?.nome || "Visitante";

  socket.emit("mensagem-chat", {
    room: roomAtual,
    nome,
    texto: chatTexto.value
  });

  chatTexto.value = "";
});

socket.on("nova-mensagem", (data) => {
  addMensagem(`<strong>${data.nome}</strong>: ${data.texto} <small>${data.hora}</small>`);
});

socket.on("chat-sistema", (msg) => {
  addMensagem(`<em>${msg}</em>`);
});

socket.on("chat-viewers", (total) => {
  viewers.textContent = `Pessoas na sala: ${total}`;
});

initTheme();
