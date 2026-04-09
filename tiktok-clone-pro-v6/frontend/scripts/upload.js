import { API_URL, getToken, initTheme } from "./api.js";

const uploadForm = document.getElementById("uploadForm");
const msg = document.getElementById("msg");

uploadForm?.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    const descricao = document.getElementById("descricao").value;
    const musica = document.getElementById("musica").value;
    const video = document.getElementById("video").files[0];

    const formData = new FormData();
    formData.append("descricao", descricao);
    formData.append("musica", musica);
    formData.append("video", video);

    const response = await fetch(`${API_URL}/videos`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${getToken()}`
      },
      body: formData
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message);

    msg.textContent = "Vídeo publicado com sucesso";
    uploadForm.reset();
  } catch (error) {
    msg.textContent = error.message;
  }
});

initTheme();
