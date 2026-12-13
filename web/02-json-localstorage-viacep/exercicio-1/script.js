const livro = {
  titulo: "Dom Casmurro",
  autor: "Machado de Assis",
  ano: 1899,
  generos: ["Romance", "Literatura Brasileira"]
};

const livroJson = JSON.stringify(livro);
console.log(livroJson);

const livroConvertido = JSON.parse(livroJson);
console.log(livroConvertido.autor);
