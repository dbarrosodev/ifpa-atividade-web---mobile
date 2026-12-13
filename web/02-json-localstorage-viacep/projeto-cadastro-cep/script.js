const form = document.getElementById("form-cadastro");
const campoCep = document.getElementById("cep");
const statusCep = document.getElementById("status-cep");
const lista = document.getElementById("lista");
const buscaCidade = document.getElementById("busca-cidade");

function salvar(chave, dados) {
  localStorage.setItem(chave, JSON.stringify(dados));
}

function carregar(chave) {
  return JSON.parse(localStorage.getItem(chave)) || [];
}

let clientes = carregar("clientes");
let cepValido = false;
let dddAtual = "";
let ultimoCepBuscado = "";

function limparCep(texto) {
  return texto.replace(/\D/g, "");
}

function aplicarMascaraCep(texto) {
  const digitos = limparCep(texto).slice(0, 8);
  if (digitos.length > 5) {
    return `${digitos.slice(0, 5)}-${digitos.slice(5)}`;
  }
  return digitos;
}

async function consultarCep(cep) {
  const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  if (!resposta.ok) throw new Error("CEP inválido");

  const dados = await resposta.json();
  if (dados.erro) throw new Error("CEP não encontrado");

  return dados;
}

function mostrarStatus(texto, classe) {
  statusCep.textContent = texto;
  statusCep.className = classe;
}

function preencherEndereco(dados) {
  document.getElementById("rua").value = dados.logradouro;
  document.getElementById("bairro").value = dados.bairro;
  document.getElementById("cidade").value = dados.localidade;
  document.getElementById("uf").value = dados.uf;
  document.getElementById("numero").focus();
}

function limparEndereco() {
  ["rua", "bairro", "cidade", "uf"].forEach((id) => {
    document.getElementById(id).value = "";
  });
}

async function buscarCep(cep) {
  cepValido = false;
  dddAtual = "";
  mostrarStatus("Buscando endereço...", "carregando");

  try {
    const dados = await consultarCep(cep);
    if (limparCep(campoCep.value) !== cep) return;
    preencherEndereco(dados);
    dddAtual = dados.ddd || "";
    cepValido = true;
    mostrarStatus("Endereço encontrado!", "sucesso");
  } catch (erro) {
    if (limparCep(campoCep.value) !== cep) return;
    limparEndereco();
    cepValido = false;
    dddAtual = "";
    mostrarStatus(erro.message, "erro");
  }
}

campoCep.addEventListener("input", () => {
  campoCep.value = aplicarMascaraCep(campoCep.value);
  const cep = limparCep(campoCep.value);

  if (cep.length < 8) {
    cepValido = false;
    dddAtual = "";
    ultimoCepBuscado = "";
    limparEndereco();
    mostrarStatus("", "");
    return;
  }

  if (cep.length === 8 && cep !== ultimoCepBuscado) {
    ultimoCepBuscado = cep;
    buscarCep(cep);
  }
});

campoCep.addEventListener("blur", () => {
  const cep = limparCep(campoCep.value);

  if (cep.length !== 8) {
    cepValido = false;
    dddAtual = "";
    mostrarStatus("Digite um CEP com 8 dígitos.", "erro");
    limparEndereco();
    return;
  }

  if (!cepValido && cep !== ultimoCepBuscado) {
    ultimoCepBuscado = cep;
    buscarCep(cep);
  }
});

function renderizarLista() {
  lista.innerHTML = "";
  const filtro = buscaCidade.value.trim().toLowerCase();

  const filtrados = clientes.filter((cliente) =>
    cliente.cidade.toLowerCase().includes(filtro)
  );

  filtrados.forEach((cliente) => {
    const item = document.createElement("li");
    const dddTexto = cliente.ddd ? ` (DDD ${cliente.ddd})` : "";
    item.textContent = `${cliente.nome}${dddTexto} — ${cliente.rua}, ${cliente.numero}, ${cliente.cidade}/${cliente.uf} `;

    const botao = document.createElement("button");
    botao.textContent = "Excluir";
    botao.addEventListener("click", () => {
      const indice = clientes.indexOf(cliente);
      if (indice !== -1) {
        clientes.splice(indice, 1);
        salvar("clientes", clientes);
        renderizarLista();
      }
    });

    item.appendChild(botao);
    lista.appendChild(item);
  });
}

buscaCidade.addEventListener("input", renderizarLista);

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (!cepValido) {
    mostrarStatus("Informe um CEP válido antes de cadastrar.", "erro");
    campoCep.focus();
    return;
  }

  const cliente = {
    nome: document.getElementById("nome").value.trim(),
    cep: campoCep.value,
    ddd: dddAtual,
    rua: document.getElementById("rua").value,
    numero: document.getElementById("numero").value,
    bairro: document.getElementById("bairro").value,
    cidade: document.getElementById("cidade").value,
    uf: document.getElementById("uf").value
  };

  clientes.push(cliente);
  salvar("clientes", clientes);
  renderizarLista();

  form.reset();
  mostrarStatus("", "");
  cepValido = false;
  dddAtual = "";
  ultimoCepBuscado = "";
});

renderizarLista();
