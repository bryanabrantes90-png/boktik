import { API_URL } from "./api.js";

const loginForm = document.getElementById("loginForm");
const cadastroForm = document.getElementById("cadastroForm");
const msg = document.getElementById("msg");

function salvarAuth(data) {
  localStorage.setItem("token", data.token);
  localStorage.setItem("usuario", JSON.stringify(data.usuario));
}

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
      const email = document.getElementById("email").value;
      const senha = document.getElementById("senha").value;

      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      salvarAuth(data);
      msg.textContent = "Login realizado com sucesso";
      setTimeout(() => window.location.href = "index.html", 1000);
    } catch (error) {
      msg.textContent = error.message;
    }
  });
}

if (cadastroForm) {
  cadastroForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
      const nome = document.getElementById("nome").value;
      const email = document.getElementById("email").value;
      const senha = document.getElementById("senha").value;

      const response = await fetch(`${API_URL}/auth/cadastro`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, senha })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      salvarAuth(data);
      msg.textContent = "Conta criada com sucesso";
      setTimeout(() => window.location.href = "index.html", 1000);
    } catch (error) {
      msg.textContent = error.message;
    }
  });
}
