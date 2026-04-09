import { request, initTheme } from "./api.js";

const chamadaForm = document.getElementById("chamadaForm");
const chamadaPara = document.getElementById("chamadaPara");
const tipoChamada = document.getElementById("tipoChamada");
const msgChamada = document.getElementById("msgChamada");
const listaChamadas = document.getElementById("listaChamadas");

function renderChamadas(lista) {
  listaChamadas.innerHTML = lista.map((item) => `
    <div class="usuario-item">
      <img src="${item.de?.avatar || 'https://i.pravatar.cc/150?img=12'}" alt="avatar" />
      <div class="usuario-info">
        <strong>${item.tipo === "video" ? "📹" : "🎧"} ${item.de?.nome || "Usuário"} → ${item.para?.nome || "Usuário"}</strong>
        <p>Status: ${item.status}</p>
        <small>${new Date(item.createdAt).toLocaleString()}</small>
      </div>
    </div>
  `).join("");
}

async function carregarChamadas() {
  try {
    const chamadas = await request("/chamadas");
    renderChamadas(chamadas);
  } catch (error) {
    listaChamadas.innerHTML = `<p>${error.message}</p>`;
  }
}

chamadaForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    await request("/chamadas", {
      method: "POST",
      body: JSON.stringify({
        para: chamadaPara.value,
        tipo: tipoChamada.value
      })
    });

    msgChamada.textContent = "Chamada fake iniciada";
    chamadaForm.reset();
    carregarChamadas();
  } catch (error) {
    msgChamada.textContent = error.message;
  }
});

initTheme();
carregarChamadas();
