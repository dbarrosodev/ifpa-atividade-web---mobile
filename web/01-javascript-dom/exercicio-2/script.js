function classificarIMC(peso, altura) {
  const imc = peso / (altura * altura);

  if (imc < 18.5) {
    return "Abaixo do peso";
  } else if (imc <= 24.9) {
    return "Normal";
  } else {
    return "Acima do peso";
  }
}

console.log(classificarIMC(50, 1.75));
console.log(classificarIMC(70, 1.75));
console.log(classificarIMC(85, 1.75));
