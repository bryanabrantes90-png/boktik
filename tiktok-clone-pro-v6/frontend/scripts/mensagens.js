import { request, getUsuario, initTheme } from "./api.js";

const socket = io("http://localhost:3001");
const mensagemForm = document.getElementById("mensagemForm");
const destinoId = document.getElementById("destinoId");
const textoMensagem = document.getElementById("textoMensagem");
const msgPrivada = document.getElementById("msgPrivada");
const listaMensagens = document.getElementById("listaMensagens");

function renderMensagens(lista) {
  const me = getUsuario();

  listaMensagens.innerHTML = lista.map((item) => `
    <div class="usuario-item">
      <img src="${item.de?.avatar || 'https://i.pravatar.cc/150?img=12'}" alt="avatar" />
      <div class="usuario-info">
        <strong>${item.de?.nome || "Usuário"} → ${item.para?.nome || "Usuário"}</strong>
        <p>${item.texto}</p>
        <small>${new Date(item.createdAt).toLocaleString()}</small>
      </div>
    </div>
  `).join("");
}

async function carregarMensagens() {
  try {
    const mensagens = await request("/mensagens");
    renderMensagens(mensagens);
  } catch (error) {
    listaMensagens.innerHTML = `<p>${error.message}</p>`;
  }
}

mensagemForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    const usuario = getUsuario();
    const payload = {
      para: destinoId.value,
      texto: textoMensagem.value
    };

    const enviada = await request("/mensagens", {
      method: "POST",
      body: JSON.stringify(payload)
    });

    socket.emit("private-message", {
      deNome: usuario?.nome || "Você",
      para: payload.para,
      texto: payload.texto
    });

    msgPrivada.textContent = "Mensagem enviada";
    textoMensagem.value = "";
    carregarMensagens();
  } catch (error) {
    msgPrivada.textContent = error.message;
  }
});

socket.on("private-message-received", () => {
  carregarMensagens();
});

initTheme();
carregarMensagens();
