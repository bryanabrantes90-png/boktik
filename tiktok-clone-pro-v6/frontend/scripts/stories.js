import { API_URL, getToken, request, initTheme } from "./api.js";

const stories = document.getElementById("stories");
const storyForm = document.getElementById("storyForm");
const storyMsg = document.getElementById("storyMsg");

async function carregarStories() {
  try {
    const lista = await request("/stories");
    stories.innerHTML = lista.map((story) => `
      <div class="story-card">
        ${story.tipo === "video"
          ? `<video src="${story.mediaUrl}" controls></video>`
          : `<img src="${story.mediaUrl}" alt="story" />`
        }
        <div style="padding:10px">
          <strong>@${story.usuario?.nome || "usuario"}</strong>
          <p>${story.legenda || ""}</p>
        </div>
      </div>
    `).join("");
  } catch (error) {
    stories.innerHTML = `<p>${error.message}</p>`;
  }
}

storyForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    const legenda = document.getElementById("legendaStory").value;
    const arquivo = document.getElementById("story").files[0];

    const formData = new FormData();
    formData.append("legenda", legenda);
    formData.append("story", arquivo);

    const response = await fetch(`${API_URL}/stories`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${getToken()}`
      },
      body: formData
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message);

    storyMsg.textContent = "Story publicado";
    storyForm.reset();
    carregarStories();
  } catch (error) {
    storyMsg.textContent = error.message;
  }
});

initTheme();
carregarStories();
