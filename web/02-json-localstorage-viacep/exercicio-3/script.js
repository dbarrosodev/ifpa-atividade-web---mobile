const botao = document.getElementById("btn-tema");

const temaSalvo = localStorage.getItem("tema");
if (temaSalvo === "escuro") {
  document.body.classList.add("escuro");
}

botao.addEventListener("click", () => {
  document.body.classList.toggle("escuro");

  if (document.body.classList.contains("escuro")) {
    localStorage.setItem("tema", "escuro");
  } else {
    localStorage.setItem("tema", "claro");
  }
});
