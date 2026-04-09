import { request, initTheme } from "./api.js";

const liveForm = document.getElementById("liveForm");
const liveMsg = document.getElementById("liveMsg");
const lives = document.getElementById("lives");

async function carregarLives() {
  try {
    const lista = await request("/lives");
    lives.innerHTML = lista.map((live) => `
      <div class="usuario-item">
        <img src="${live.host?.avatar || 'https://i.pravatar.cc/150?img=20'}" alt="host" />
        <div class="usuario-info">
          <strong>${live.titulo}</strong>
          <p>@${live.host?.nome || "host"}</p>
          <small>Status: ${live.status} • viewers fake: ${live.viewersFake}</small>
        </div>
      </div>
    `).join("");
  } catch (error) {
    lives.innerHTML = `<p>${error.message}</p>`;
  }
}

liveForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    const titulo = document.getElementById("tituloLive").value;
    await request("/lives", {
      method: "POST",
      body: JSON.stringify({ titulo })
    });

    liveMsg.textContent = "Live criada";
    liveForm.reset();
    carregarLives();
  } catch (error) {
    liveMsg.textContent = error.message;
  }
});

initTheme();
carregarLives();
