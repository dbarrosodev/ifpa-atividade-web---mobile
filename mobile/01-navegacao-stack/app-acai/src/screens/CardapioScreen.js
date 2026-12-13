import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { TAMANHOS, ACOMPANHAMENTOS, PRECO_EXTRA, LIMITE_GRATIS, formatarReais } from '../utils/cardapio';

export default function CardapioScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.titulo}>Açaí do Campus</Text>
        <Text style={styles.subtitulo}>Monte pelo celular e retire direto no balcão</Text>
      </View>

      <Text style={styles.secao}>Tamanhos</Text>
      <View style={[styles.linha, styles.cabecalho]}>
        <Text style={[styles.celula, styles.textoCabecalho]}>Tamanho</Text>
        <Text style={[styles.celulaDireita, styles.textoCabecalho]}>Preço</Text>
      </View>

      {TAMANHOS.map((item) => (
        <View key={item.id} style={styles.linha}>
          <Text style={styles.celula}>{item.nome}</Text>
          <Text style={styles.celulaDireita}>{formatarReais(item.preco)}</Text>
        </View>
      ))}

      <Text style={styles.secao}>Acompanhamentos</Text>
      <Text style={styles.regra}>
        Até {LIMITE_GRATIS} acompanhamentos grátis. A partir do 4º, {formatarReais(PRECO_EXTRA)} cada.
      </Text>

      <View style={styles.caixaExtras}>
        {ACOMPANHAMENTOS.map((item) => (
          <View key={item} style={styles.itemExtra}>
            <Text style={styles.textoExtra}>• {item}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('MontarPedido')}
      >
        <Text style={styles.textoBotao}>Montar meu açaí</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#F8F2FB', flexGrow: 1 },
  banner: {
    backgroundColor: '#6A1B9A',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: 'center',
  },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#fff' },
  subtitulo: { fontSize: 14, color: '#E1BEE7', marginTop: 4, textAlign: 'center' },
  secao: { fontSize: 18, fontWeight: 'bold', color: '#4A148C', marginTop: 8, marginBottom: 8 },
  linha: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 6,
  },
  cabecalho: { backgroundColor: '#6A1B9A' },
  textoCabecalho: { color: '#fff', fontWeight: 'bold' },
  celula: { flex: 1, fontSize: 16, color: '#333' },
  celulaDireita: { fontSize: 16, fontWeight: 'bold', color: '#4A148C' },
  regra: { fontSize: 14, color: '#555', marginBottom: 10 },
  caixaExtras: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 24,
  },
  itemExtra: { paddingVertical: 4 },
  textoExtra: { fontSize: 15, color: '#333' },
  botao: {
    backgroundColor: '#6A1B9A',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  textoBotao: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
