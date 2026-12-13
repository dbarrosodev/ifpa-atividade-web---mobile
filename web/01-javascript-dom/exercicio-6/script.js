const valorEl = document.getElementById("valor");
const btnMais = document.getElementById("btn-mais");
const btnMenos = document.getElementById("btn-menos");

let contador = 0;

function atualizarTela() {
  valorEl.textContent = contador;
  if (contador < 0) {
    valorEl.classList.add("negativo");
  } else {
    valorEl.classList.remove("negativo");
  }
}

btnMais.addEventListener("click", () => {
  contador++;
  atualizarTela();
});

btnMenos.addEventListener("click", () => {
  contador--;
  atualizarTela();
});
