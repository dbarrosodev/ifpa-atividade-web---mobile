# Atividades IFPA — Web & Mobile

Repositório organizado com as atividades práticas de desenvolvimento **Web** e **Mobile** (React Native / Expo).

## Estrutura do repositório

```text
.
├── web/
│   ├── 01-javascript-dom/
│   └── 02-json-localstorage-viacep/
└── mobile/
    ├── 01-navegacao-stack/
    │   ├── app-acai/
    │   └── app-imc/
    ├── 02-pokedex/
    └── 03-camera-gps-mapa/
```

---

## Atividades Web (`web/`)

### `01-javascript-dom`
Exercícios introdutórios de JavaScript e manipulação do DOM:
- `exercicio-1`: Console
- `exercicio-2`: Condicionais
- `exercicio-3`: Laços
- `exercicio-4`: Arrays
- `exercicio-5`: Objetos
- `exercicio-6`: Contador com HTML, CSS e JS
- `exercicio-7`: Lista de Tarefas com DOM

### `02-json-localstorage-viacep`
Exercícios de JSON, persistência no navegador, assincronismo e consumo de API:
- `exercicio-1`: Manipulação de JSON
- `exercicio-2`: Correção de sintaxe JSON (`corrigido.json`)
- `exercicio-3`: Tema claro/escuro com `localStorage`
- `exercicio-4`: Contador de visitas com `localStorage`
- `exercicio-5`: Execução assíncrona (`setTimeout`)
- `exercicio-6`: Promises e `async/await`
- `exercicio-7`: Consulta de CEP com ViaCEP
- `projeto-cadastro-cep`: Projeto de Cadastro de Clientes com preenchimento por CEP
- `respostas.md`: Respostas discursivas dos exercícios 2, 5 e 6

> Para testar as atividades Web, basta abrir o arquivo `index.html` de cada exercício no navegador (ou utilizar uma extensão como Live Server).

---

## Atividades Mobile (`mobile/`)

Projetos desenvolvidos com **Expo** e **React Native**.

### `01-navegacao-stack`
Aplicativos com navegação em pilha utilizando `@react-navigation/native-stack`:
- `app-imc`: Calculadora de IMC com telas `Home`, `Resultado` e `Tabela`
- `app-acai`: Aplicativo de pedidos (*Açaí do Campus*) com telas `Cardapio`, `MontarPedido`, `Resumo` e `Confirmado`

### `02-pokedex`
Aplicativo Pokédex com `expo-router`, consumo da PokéAPI, detalhes de Pokémon (`pokemon/[id]`), favoritos salvos localmente com `AsyncStorage` e tela de Quiz.

### `03-camera-gps-mapa`
Aplicativo *Meus Lugares* com `expo-router`, utilizando câmera (`expo-camera`), localização GPS (`expo-location`), mapa (`react-native-maps`), sistema de arquivos (`expo-file-system`) e `AsyncStorage`.

### Como executar os projetos Mobile

Entre na pasta do aplicativo desejado, instale as dependências e inicie o Expo:

```bash
cd mobile/02-pokedex
npm install
npx expo start
```
