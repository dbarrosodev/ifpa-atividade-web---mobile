import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { formatarReais } from '../utils/cardapio';

export default function ConfirmadoScreen({ route, navigation }) {
  const { nome, total } = route.params;
  const [numeroPedido] = useState(() => Math.floor(Math.random() * 900) + 100);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Pedido confirmado!</Text>

      <View style={styles.badge}>
        <Text style={styles.numero}>#{numeroPedido}</Text>
      </View>

      <Text style={styles.texto}>Obrigado, {nome}!</Text>
      <Text style={styles.texto}>Total a pagar no balcão: {formatarReais(total)}</Text>
      <Text style={styles.tempo}>Tempo estimado de preparo: 15 a 20 minutos</Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.popToTop()}
      >
        <Text style={styles.textoBotao}>Novo pedido</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F8F2FB' },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#4A148C', marginBottom: 20 },
  badge: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#6A1B9A',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  numero: { fontSize: 36, fontWeight: 'bold', color: '#fff' },
  texto: { fontSize: 18, color: '#333', marginBottom: 8, textAlign: 'center' },
  tempo: { fontSize: 15, color: '#666', marginTop: 8, marginBottom: 32, textAlign: 'center' },
  botao: { backgroundColor: '#6A1B9A', padding: 16, borderRadius: 10, alignItems: 'center', width: '100%' },
  textoBotao: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
