import { request, getUsuario, initTheme } from "./api.js";

const perfil = document.getElementById("perfil");
const meusVideos = document.getElementById("meusVideos");

async function carregarPerfil() {
  const usuarioLocal = getUsuario();

  if (!usuarioLocal) {
    perfil.innerHTML = "<p>Faça login para ver seu perfil.</p>";
    return;
  }

  try {
    const usuario = await request("/auth/me");
    const videos = await request(`/videos/usuario/${usuario._id}`);

    perfil.innerHTML = `
      <img src="${usuario.avatar}" alt="avatar" />
      <h2>${usuario.nome}</h2>
      <p>${usuario.bio}</p>
      <p>${videos.length} vídeos</p>
      <p>${usuario.seguidores?.length || 0} seguidores • ${usuario.seguindo?.length || 0} seguindo</p>
      <p>${usuario.isAdmin ? "Administrador premium" : "Usuário"}</p>
      <p><strong>ID:</strong> ${usuario._id}</p>
    `;

    meusVideos.innerHTML = videos.map((video) => `
      <video src="${video.videoUrl}" controls></video>
    `).join("");
  } catch (error) {
    perfil.innerHTML = `<p>${error.message}</p>`;
  }
}

initTheme();
carregarPerfil();
