const mensagem = document.getElementById("mensagem");

let visitas = Number(localStorage.getItem("visitas")) || 0;
visitas++;

localStorage.setItem("visitas", visitas);
mensagem.textContent = `Você visitou esta página ${visitas} vezes`;
