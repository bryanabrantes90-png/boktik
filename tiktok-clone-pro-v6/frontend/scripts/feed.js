import { request, getUsuario, initTheme } from "./api.js";

const feed = document.getElementById("feed");
const storiesPreview = document.getElementById("storiesPreview");

async function carregarStoriesPreview() {
  try {
    const stories = await request("/stories");
    if (!storiesPreview) return;

    storiesPreview.innerHTML = stories.map((story) => `
      <div class="story-bubble">
        <div class="story-ring">
          <img src="${story.usuario?.avatar || story.mediaUrl}" alt="${story.usuario?.nome || 'story'}" />
        </div>
        <small>@${story.usuario?.nome || "user"}</small>
      </div>
    `).join("");
  } catch {}
}

async function carregarFeed() {
  try {
    const videos = await request("/videos");
    const usuario = getUsuario();

    feed.innerHTML = videos.map((video) => `
      <article class="video-card">
        <video src="${video.videoUrl}" autoplay muted loop playsinline controls></video>
        <div class="overlay">
          <div class="video-info">
            <h3>@${video.usuario?.nome || "usuario"}</h3>
            <p>${video.descricao}</p>
            <p>🎵 ${video.musica || "Áudio original"}</p>
            <p>↗ ${video.compartilhamentos || 0}</p>
          </div>
          <div class="actions">
            <button data-id="${video._id}" class="like-btn">❤️ ${video.curtidas?.length || 0}</button>
            <button data-id="${video._id}" class="save-btn">🔖</button>
            <button data-id="${video._id}" class="share-btn">↗</button>
          </div>
        </div>
      </article>
    `).join("");

    document.querySelectorAll(".like-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!usuario) return alert("Faça login para curtir");

        try {
          const data = await request(`/videos/${btn.dataset.id}/curtir`, { method: "PATCH" });
          btn.textContent = `❤️ ${data.totalCurtidas}`;
        } catch (error) {
          alert(error.message);
        }
      });
    });

    document.querySelectorAll(".save-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!usuario) return alert("Faça login para salvar");

        try {
          const data = await request(`/videos/${btn.dataset.id}/salvar`, { method: "PATCH" });
          alert(data.message);
        } catch (error) {
          alert(error.message);
        }
      });
    });

    document.querySelectorAll(".share-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        if (!usuario) return alert("Faça login para compartilhar");

        try {
          const data = await request(`/videos/${btn.dataset.id}/compartilhar`, { method: "PATCH" });
          if (navigator.clipboard) {
            await navigator.clipboard.writeText(data.shareUrl);
            alert("Link copiado");
          } else {
            alert(data.shareUrl);
          }
        } catch (error) {
          alert(error.message);
        }
      });
    });

  } catch (error) {
    feed.innerHTML = `<p>${error.message}</p>`;
  }
}

initTheme();
carregarStoriesPreview();
carregarFeed();
