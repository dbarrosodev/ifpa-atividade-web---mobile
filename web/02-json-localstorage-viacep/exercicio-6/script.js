function buscarNota(nome) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (nome === "Ana") {
        resolve(9.5);
      } else {
        reject("Aluno não encontrado");
      }
    }, 2000);
  });
}

async function mostrarNota() {
  try {
    const nota = await buscarNota("Ana");
    console.log("Nota:", nota);
  } catch (erro) {
    console.log("Erro:", erro);
  }
}

mostrarNota();
