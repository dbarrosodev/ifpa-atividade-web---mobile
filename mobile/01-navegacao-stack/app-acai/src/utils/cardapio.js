export const TAMANHOS = [
  { id: '300', nome: 'Açaí 300 ml', preco: 12 },
  { id: '500', nome: 'Açaí 500 ml', preco: 16 },
  { id: '700', nome: 'Açaí 700 ml', preco: 20 },
];

export const ACOMPANHAMENTOS = [
  'Granola',
  'Banana',
  'Morango',
  'Paçoca',
  'Leite em pó',
  'Leite condensado',
];

export const LIMITE_GRATIS = 3;
export const PRECO_EXTRA = 2;
export const CUPOM_VALIDO = 'CALOURO';

export function calcularPedido(tamanho, extras, cupom = '') {
  const valorTamanho = tamanho.preco;
  const extrasPagos = Math.max(0, extras.length - LIMITE_GRATIS);
  const valorExtras = extrasPagos * PRECO_EXTRA;
  const subtotal = valorTamanho + valorExtras;
  const cupomAplicado = cupom.trim().toUpperCase() === CUPOM_VALIDO;
  const desconto = cupomAplicado ? subtotal * 0.1 : 0;
  const total = subtotal - desconto;

  return {
    valorTamanho,
    extrasPagos,
    valorExtras,
    subtotal,
    cupomAplicado,
    desconto,
    total,
  };
}

export function formatarReais(valor) {
  return 'R$ ' + valor.toFixed(2).replace('.', ',');
}
