import { useState, useCallback } from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { carregarLugares } from '../storage/lugares';

export default function Lista() {
  const [lugares, setLugares] = useState([]);

  useFocusEffect(
    useCallback(() => {
      async function carregar() {
        const lista = await carregarLugares();
        setLugares([...lista].reverse());
      }
      carregar();
    }, [])
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={lugares}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum lugar registrado ainda.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.cartao}>
            <Image source={{ uri: item.foto }} style={styles.foto} />
            <View style={styles.textos}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.data}>
                {new Date(item.data).toLocaleString('pt-BR')}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },
  lista: {
    padding: 16,
  },
  cartao: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    elevation: 2,
  },
  foto: {
    width: 64,
    height: 64,
    borderRadius: 8,
  },
  textos: {
    flex: 1,
    marginLeft: 12,
  },
  nome: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },
  data: {
    fontSize: 13,
    color: '#777777',
    marginTop: 4,
  },
  vazio: {
    marginTop: 40,
    textAlign: 'center',
    fontSize: 16,
    color: '#888888',
  },
});
