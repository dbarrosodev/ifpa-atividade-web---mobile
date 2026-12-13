import { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import PokemonCard from '../components/PokemonCard';
import { carregarFavoritos } from '../storage/favoritos';

export default function Index() {
  const [pokemons, setPokemons] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [busca, setBusca] = useState('');
  const [ordemAlfabetica, setOrdemAlfabetica] = useState(false);
  const [favoritos, setFavoritos] = useState([]);

  async function carregarPokemons() {
    setCarregando(true);
    setErro(false);
    try {
      const resposta = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
      const dados = await resposta.json();
      const lista = dados.results.map((item, indice) => ({
        id: indice + 1,
        nome: item.name,
      }));
      setPokemons(lista);
    } catch (e) {
      setErro(true);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarPokemons();
  }, []);

  useFocusEffect(
    useCallback(() => {
      async function atualizarFavoritos() {
        const lista = await carregarFavoritos();
        setFavoritos(lista);
      }
      atualizarFavoritos();
    }, [])
  );

  const textoBusca = busca.trim().toLowerCase();

  const pokemonsFiltrados = pokemons.filter((pokemon) => {
    const nomeCombina = pokemon.nome.includes(textoBusca);
    const numeroCombina = String(pokemon.id) === textoBusca;
    return nomeCombina || numeroCombina;
  });

  const listaOrdenada = ordemAlfabetica
    ? [...pokemonsFiltrados].sort((a, b) => a.nome.localeCompare(b.nome))
    : pokemonsFiltrados;

  function abrirDetalhes(pokemon) {
    router.push({
      pathname: '/pokemon/[id]',
      params: { id: pokemon.id, nome: pokemon.nome },
    });
  }

  function abrirAleatorio() {
    if (pokemons.length === 0) return;
    const indice = Math.floor(Math.random() * pokemons.length);
    abrirDetalhes(pokemons[indice]);
  }

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#E3350D" />
        <Text style={styles.mensagem}>Carregando Pokémon...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centro}>
        <Text style={styles.mensagem}>Não foi possível carregar a lista. 😕</Text>
        <Pressable style={styles.botao} onPress={carregarPokemons}>
          <Text style={styles.textoBotao}>Tentar novamente</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.campoBusca}
        placeholder="Buscar por nome ou número..."
        value={busca}
        onChangeText={setBusca}
      />

      <Text style={styles.contagem}>
        {listaOrdenada.length} Pokémon encontrados
      </Text>

      <View style={styles.barraAcoes}>
        <Pressable style={styles.botaoAcao} onPress={() => setOrdemAlfabetica(!ordemAlfabetica)}>
          <Text style={styles.textoAcao}>
            {ordemAlfabetica ? 'Ordenar: #Número' : 'Ordenar: A-Z'}
          </Text>
        </Pressable>

        <Pressable style={styles.botaoAcao} onPress={abrirAleatorio}>
          <Text style={styles.textoAcao}>Surpreenda-me</Text>
        </Pressable>

        <Pressable style={styles.botaoQuiz} onPress={() => router.push('/quiz')}>
          <Text style={styles.textoAcao}>Quiz</Text>
        </Pressable>
      </View>

      <FlatList
        data={listaOrdenada}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <PokemonCard
            pokemon={item}
            favorito={favoritos.some((fav) => fav.id === item.id)}
            aoPressionar={() => abrirDetalhes(item)}
          />
        )}
        numColumns={2}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum Pokémon encontrado 😢</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F2F2F2',
  },
  mensagem: {
    marginTop: 12,
    fontSize: 16,
    color: '#555555',
  },
  botao: {
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#E3350D',
    borderRadius: 24,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  campoBusca: {
    margin: 12,
    marginBottom: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    fontSize: 16,
    elevation: 2,
  },
  contagem: {
    textAlign: 'center',
    fontSize: 14,
    color: '#666666',
    marginBottom: 6,
  },
  barraAcoes: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 12,
    marginBottom: 6,
  },
  botaoAcao: {
    backgroundColor: '#3B4CCA',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  botaoQuiz: {
    backgroundColor: '#E3350D',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
  },
  textoAcao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
  lista: {
    padding: 6,
  },
  vazio: {
    marginTop: 40,
    textAlign: 'center',
    fontSize: 16,
    color: '#888888',
  },
});
