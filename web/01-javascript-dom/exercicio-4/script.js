const precos = [19.9, 5.5, 42, 7.25];

const acimaDe10 = precos.filter((preco) => preco > 10);
const soma = precos.reduce((acc, preco) => acc + preco, 0);

console.log(acimaDe10);
console.log(soma);
