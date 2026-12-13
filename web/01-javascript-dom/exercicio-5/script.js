const alunos = [
  { nome: "Ana", media: 8.5 },
  { nome: "Bruno", media: 5.0 },
  { nome: "Carla", media: 7.0 }
];

const aprovados = alunos.filter((aluno) => aluno.media >= 7);

aprovados.forEach((aluno) => {
  console.log(aluno.nome);
});
