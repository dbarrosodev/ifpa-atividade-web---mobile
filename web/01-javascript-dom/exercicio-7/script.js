const campo = document.getElementById("campo");
const botao = document.getElementById("btn");
const lista = document.querySelector(".lista");
const pendentes = document.getElementById("pendentes");

function atualizarPendentes() {
  const itens = document.querySelectorAll(".lista .item");
  let total = 0;

  itens.forEach((item) => {
    if (!item.classList.contains("concluida")) {
      total++;
    }
  });

  if (total === 1) {
    pendentes.textContent = "1 tarefa pendente";
  } else {
    pendentes.textContent = `${total} tarefas pendentes`;
  }
}

function adicionarTarefa() {
  const texto = campo.value.trim();

  if (texto === "") {
    alert("Digite uma tarefa!");
    return;
  }

  const item = document.createElement("li");
  item.classList.add("item");

  const span = document.createElement("span");
  span.textContent = texto;

  const btnRemover = document.createElement("button");
  btnRemover.textContent = "×";
  btnRemover.classList.add("btn-remover");

  item.addEventListener("click", () => {
    item.classList.toggle("concluida");
    atualizarPendentes();
  });

  btnRemover.addEventListener("click", (e) => {
    e.stopPropagation();
    item.remove();
    atualizarPendentes();
  });

  item.appendChild(span);
  item.appendChild(btnRemover);
  lista.appendChild(item);

  campo.value = "";
  campo.focus();
  atualizarPendentes();
}

botao.addEventListener("click", adicionarTarefa);

campo.addEventListener("keydown", (e) => {
  if (e.key === "Enter") adicionarTarefa();
});

atualizarPendentes();
