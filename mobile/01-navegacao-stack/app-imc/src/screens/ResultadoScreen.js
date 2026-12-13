import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { classificarIMC, formatar } from '../utils/imc';

export default function ResultadoScreen({ route, navigation }) {
  const { imc, peso, altura } = route.params;
  const faixa = classificarIMC(imc);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Seu IMC é</Text>

      <View style={[styles.circulo, { backgroundColor: faixa.cor }]}>
        <Text style={styles.valor}>{formatar(imc)}</Text>
      </View>

      <Text style={[styles.categoria, { color: faixa.cor }]}>{faixa.categoria}</Text>
      <Text style={styles.dica}>{faixa.dica}</Text>

      <Text style={styles.dados}>
        Peso: {formatar(peso)} kg | Altura: {formatar(altura, 2)} m
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Tabela', { imc: imc })}
      >
        <Text style={styles.textoBotao}>VER NA TABELA</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoSecundario} onPress={() => navigation.goBack()}>
        <Text style={styles.textoBotaoSecundario}>Calcular novamente</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoSecundario} onPress={() => navigation.popToTop()}>
        <Text style={styles.textoBotaoSecundario}>Início</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F5F3FA' },
  label: { fontSize: 18, color: '#555', marginBottom: 16 },
  circulo: { width: 160, height: 160, borderRadius: 80, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  valor: { fontSize: 44, fontWeight: 'bold', color: '#fff' },
  categoria: { fontSize: 26, fontWeight: 'bold', marginBottom: 8 },
  dica: { fontSize: 16, color: '#444', textAlign: 'center', marginBottom: 16 },
  dados: { fontSize: 14, color: '#777', marginBottom: 32 },
  botao: { backgroundColor: '#5E35B1', padding: 16, borderRadius: 10, alignItems: 'center', width: '100%' },
  textoBotao: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  botaoSecundario: { padding: 12 },
  textoBotaoSecundario: { color: '#5E35B1', fontSize: 16, textDecorationLine: 'underline' },
});
