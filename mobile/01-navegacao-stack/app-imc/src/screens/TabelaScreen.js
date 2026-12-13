import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { FAIXAS_IMC, classificarIMC, formatar } from '../utils/imc';

export default function TabelaScreen({ route }) {
  const imc = route.params?.imc;
  const faixaDoUsuario = imc ? classificarIMC(imc) : null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>O que é o IMC?</Text>
      <Text style={styles.texto}>
        O Índice de Massa Corporal relaciona peso e altura para indicar se o peso de um adulto
        está adequado. A conta é: peso ÷ (altura × altura).
      </Text>

      {imc && (
        <Text style={styles.seuImc}>Seu IMC: {formatar(imc)}</Text>
      )}

      <View style={[styles.linha, styles.cabecalho]}>
        <Text style={[styles.celula, styles.textoCabecalho]}>IMC</Text>
        <Text style={[styles.celula, styles.textoCabecalho]}>Classificação</Text>
      </View>

      {FAIXAS_IMC.map((faixa) => {
        const destaque = faixa === faixaDoUsuario;
        return (
          <View
            key={faixa.categoria}
            style={[styles.linha, { borderLeftColor: faixa.cor }, destaque && styles.linhaDestaque]}
          >
            <Text style={styles.celula}>{faixa.intervalo}</Text>
            <Text style={[styles.celula, destaque && styles.textoDestaque]}>
              {faixa.categoria}{destaque ? ' ← você' : ''}
            </Text>
          </View>
        );
      })}

      <Text style={styles.aviso}>
        O IMC é apenas uma referência. Ele não diferencia músculo de gordura e não vale para
        crianças, gestantes e atletas. Para uma avaliação real, procure um profissional de saúde.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#F5F3FA' },
  titulo: { fontSize: 22, fontWeight: 'bold', color: '#5E35B1', marginBottom: 8 },
  texto: { fontSize: 15, color: '#444', marginBottom: 16, lineHeight: 22 },
  seuImc: { fontSize: 18, fontWeight: 'bold', marginBottom: 12, color: '#333' },
  linha: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 14,
    marginBottom: 6,
    borderRadius: 8,
    borderLeftWidth: 8,
    borderLeftColor: 'transparent',
  },
  cabecalho: { backgroundColor: '#5E35B1', borderLeftColor: '#5E35B1' },
  textoCabecalho: { color: '#fff', fontWeight: 'bold' },
  celula: { flex: 1, fontSize: 15 },
  linhaDestaque: { backgroundColor: '#EDE7F6' },
  textoDestaque: { fontWeight: 'bold' },
  aviso: { fontSize: 13, color: '#777', marginTop: 16, fontStyle: 'italic' },
});
