import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { calcularPedido, formatarReais } from '../utils/cardapio';

export default function ResumoScreen({ route, navigation }) {
  const { nome, tamanho, extras, cupom } = route.params;
  const resumo = calcularPedido(tamanho, extras, cupom);

  return (
    <View style={styles.container}>
      <View style={styles.cartao}>
        <Text style={styles.titulo}>Resumo do Pedido</Text>

        <Text style={styles.item}>Cliente: <Text style={styles.destaque}>{nome}</Text></Text>
        <Text style={styles.item}>
          Tamanho: <Text style={styles.destaque}>{tamanho.nome}</Text> ({formatarReais(resumo.valorTamanho)})
        </Text>

        <Text style={styles.item}>
          Acompanhamentos:{' '}
          <Text style={styles.destaque}>
            {extras.length > 0 ? extras.join(', ') : 'Nenhum'}
          </Text>
        </Text>

        {resumo.extrasPagos > 0 && (
          <Text style={styles.item}>
            Adicionais ({resumo.extrasPagos} pagos):{' '}
            <Text style={styles.destaque}>{formatarReais(resumo.valorExtras)}</Text>
          </Text>
        )}

        {resumo.cupomAplicado && (
          <Text style={styles.desconto}>
            Cupom CALOURO (10%): -{formatarReais(resumo.desconto)}
          </Text>
        )}

        <View style={styles.divisor} />

        <Text style={styles.total}>Total: {formatarReais(resumo.total)}</Text>
      </View>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Confirmado', { nome: nome, total: resumo.total })}
      >
        <Text style={styles.textoBotao}>Confirmar pedido</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoSecundario}
        onPress={() => navigation.popToTop()}
      >
        <Text style={styles.textoBotaoSecundario}>Novo pedido</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#F8F2FB' },
  cartao: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 24,
  },
  titulo: { fontSize: 22, fontWeight: 'bold', color: '#4A148C', marginBottom: 16, textAlign: 'center' },
  item: { fontSize: 16, color: '#444', marginBottom: 10 },
  destaque: { fontWeight: 'bold', color: '#222' },
  desconto: { fontSize: 16, color: '#2E7D32', fontWeight: 'bold', marginBottom: 10 },
  divisor: { height: 1, backgroundColor: '#E1BEE7', marginVertical: 12 },
  total: { fontSize: 24, fontWeight: 'bold', color: '#6A1B9A', textAlign: 'center' },
  botao: { backgroundColor: '#6A1B9A', padding: 16, borderRadius: 10, alignItems: 'center' },
  textoBotao: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  botaoSecundario: { padding: 16, alignItems: 'center', marginTop: 8 },
  textoBotaoSecundario: { color: '#6A1B9A', fontSize: 16, textDecorationLine: 'underline' },
});
