import { request, initTheme } from "./api.js";

const adminStats = document.getElementById("adminStats");
const adminUsuarios = document.getElementById("adminUsuarios");

async function carregarAdmin() {
  try {
    const stats = await request("/admin/dashboard");
    adminStats.innerHTML = `
      <div class="stat-card"><h3>Usuários</h3><p>${stats.usuarios}</p></div>
      <div class="stat-card"><h3>Vídeos</h3><p>${stats.videos}</p></div>
      <div class="stat-card"><h3>Stories</h3><p>${stats.stories}</p></div>
      <div class="stat-card"><h3>Lives</h3><p>${stats.lives}</p></div>
      <div class="stat-card"><h3>Mensagens</h3><p>${stats.mensagens}</p></div>
      <div class="stat-card"><h3>Chamadas</h3><p>${stats.chamadas}</p></div>
    `;

    const usuarios = await request("/admin/usuarios");
    adminUsuarios.innerHTML = usuarios.map((u) => `
      <div class="usuario-item">
        <img src="${u.avatar}" alt="${u.nome}" />
        <div class="usuario-info">
          <strong>@${u.nome}</strong>
          <p>${u.email}</p>
          <small>${u.isAdmin ? "Admin" : "Usuário"}</small>
          <small>ID: ${u._id}</small>
        </div>
      </div>
    `).join("");
  } catch (error) {
    adminStats.innerHTML = `<p>${error.message}</p>`;
  }
}

initTheme();
carregarAdmin();
