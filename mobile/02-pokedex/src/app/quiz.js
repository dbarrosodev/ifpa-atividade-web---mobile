import { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { formatarNome, urlArte } from '../utils/formatar';

export default function Quiz() {
  const [numero, setNumero] = useState(null);
  const [nomeCorreto, setNomeCorreto] = useState('');
  const [palpite, setPalpite] = useState('');
  const [revelado, setRevelado] = useState(false);
  const [mensagem, setMensagem] = useState('');
  const [carregando, setCarregando] = useState(true);

  async function sortearPokemon() {
    setCarregando(true);
    setRevelado(false);
    setPalpite('');
    setMensagem('');

    const sorteado = Math.floor(Math.random() * 151) + 1;
    setNumero(sorteado);

    try {
      const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${sorteado}`);
      const dados = await resposta.json();
      setNomeCorreto(dados.name);
    } catch (e) {
      setMensagem('Erro ao carregar Pokémon.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    sortearPokemon();
  }, []);

  function verificarPalpite() {
    const chute = palpite.trim().toLowerCase();
    if (chute === '') return;

    if (chute === nomeCorreto) {
      setRevelado(true);
      setMensagem(`Acertou! É o ${formatarNome(nomeCorreto)}!`);
    } else {
      setMensagem('Errou! Tente novamente.');
    }
  }

  function desistir() {
    setRevelado(true);
    setMensagem(`Era o ${formatarNome(nomeCorreto)}!`);
  }

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#E3350D" />
        <Text style={styles.carregando}>Sorteando Pokémon...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Quem é esse Pokémon?</Text>

      {numero && (
        <Image
          source={{ uri: urlArte(numero) }}
          style={[styles.imagem, !revelado && styles.silhueta]}
        />
      )}

      {mensagem !== '' && <Text style={styles.mensagem}>{mensagem}</Text>}

      {!revelado ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Digite o nome do Pokémon..."
            value={palpite}
            onChangeText={setPalpite}
          />

          <View style={styles.botoes}>
            <Pressable style={styles.botao} onPress={verificarPalpite}>
              <Text style={styles.textoBotao}>Adivinhar</Text>
            </Pressable>
            <Pressable style={styles.botaoSecundario} onPress={desistir}>
              <Text style={styles.textoBotao}>Revelar</Text>
            </Pressable>
          </View>
        </>
      ) : (
        <Pressable style={styles.botao} onPress={sortearPokemon}>
          <Text style={styles.textoBotao}>Jogar novamente</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F2F2F2',
  },
  carregando: {
    marginTop: 12,
    fontSize: 16,
    color: '#555555',
  },
  container: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F2F2F2',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
  },
  imagem: {
    width: 220,
    height: 220,
    marginBottom: 16,
  },
  silhueta: {
    tintColor: '#000000',
  },
  mensagem: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E3350D',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
    elevation: 2,
  },
  botoes: {
    flexDirection: 'row',
    gap: 12,
  },
  botao: {
    backgroundColor: '#E3350D',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  botaoSecundario: {
    backgroundColor: '#666666',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
