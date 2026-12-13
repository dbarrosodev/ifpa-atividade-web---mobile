# Respostas — Roteiro de Aula 2

## Exercício 2

Erros no JSON `{nome: 'Ana', "idade": 20, }`:

1. A chave `nome` está sem aspas duplas (em JSON todas as chaves precisam estar entre aspas duplas).
2. O valor `'Ana'` está com aspas simples (em JSON strings só podem usar aspas duplas).
3. Há uma vírgula sobrando após o último item (`20, }`).

JSON corrigido:

```json
{"nome": "Ana", "idade": 20}
```

## Exercício 5

Previsão da ordem de saída:

```
A
C
B
```

O `console.log("A")` e o `console.log("C")` executam de forma síncrona primeiro. O `setTimeout` agenda a função para a fila de eventos mesmo com tempo `0`, então `"B"` só aparece depois que o código atual termina.

## Exercício 6

Versão com `then/catch`:

```js
function mostrarNota() {
  buscarNota("Ana")
    .then(nota => console.log("Nota:", nota))
    .catch(erro => console.log("Erro:", erro));
}
```

Versão com `async/await`:

```js
async function mostrarNota() {
  try {
    const nota = await buscarNota("Ana");
    console.log("Nota:", nota);
  } catch (erro) {
    console.log("Erro:", erro);
  }
}
```

A versão com `async/await` é mais fácil de ler porque o código segue uma ordem natural de cima para baixo, parecida com código síncrono, sem precisar encadear `.then` e `.catch`.
