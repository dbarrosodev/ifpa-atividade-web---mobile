const campoCep = document.getElementById("cep");
const botaoBuscar = document.getElementById("buscar");
const resultado = document.getElementById("resultado");

function mostrarResultado(texto, classe) {
  resultado.textContent = texto;
  resultado.className = classe;
}

async function consultarCep(cep) {
  const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  if (!resposta.ok) {
    throw new Error("CEP inválido");
  }
  const dados = await resposta.json();
  if (dados.erro) {
    throw new Error("CEP não encontrado");
  }
  return dados;
}

botaoBuscar.addEventListener("click", async () => {
  const cep = campoCep.value.replace(/\D/g, "");

  if (cep.length !== 8) {
    mostrarResultado("Digite um CEP com 8 dígitos.", "erro");
    return;
  }

  mostrarResultado("Buscando...", "carregando");

  try {
    const dados = await consultarCep(cep);
    mostrarResultado(`${dados.localidade} - ${dados.uf}`, "sucesso");
  } catch (erro) {
    mostrarResultado(erro.message, "erro");
  }
});
