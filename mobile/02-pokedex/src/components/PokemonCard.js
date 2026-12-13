import { Text, Image, Pressable, StyleSheet } from 'react-native';
import { formatarNumero, formatarNome, urlImagem } from '../utils/formatar';

export default function PokemonCard({ pokemon, aoPressionar, favorito = false }) {
  return (
    <Pressable style={styles.card} onPress={aoPressionar}>
      {favorito && <Text style={styles.estrela}>⭐</Text>}
      <Image source={{ uri: urlImagem(pokemon.id) }} style={styles.imagem} />
      <Text style={styles.numero}>{formatarNumero(pokemon.id)}</Text>
      <Text style={styles.nome}>{formatarNome(pokemon.nome)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    maxWidth: '47%',
    margin: 6,
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    elevation: 3,
  },
  estrela: {
    position: 'absolute',
    top: 8,
    right: 10,
    fontSize: 16,
  },
  imagem: {
    width: 96,
    height: 96,
  },
  numero: {
    fontSize: 12,
    color: '#888888',
  },
  nome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },
});
