import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { calcularIMC } from '../utils/imc';

export default function HomeScreen({ navigation }) {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [erro, setErro] = useState('');

  function handleCalcular() {
    const pesoNum = Number(peso.replace(',', '.'));
    let alturaNum = Number(altura.replace(',', '.'));

    if (!pesoNum || !alturaNum) {
      setErro('Preencha peso e altura com números válidos.');
      return;
    }

    if (alturaNum > 3) {
      alturaNum = alturaNum / 100;
    }

    setErro('');
    const imc = calcularIMC(pesoNum, alturaNum);

    navigation.navigate('Resultado', { imc: imc, peso: pesoNum, altura: alturaNum });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Descubra seu IMC</Text>
      <Text style={styles.subtitulo}>Índice de Massa Corporal</Text>

      <Text style={styles.label}>Peso (kg)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: 70"
        keyboardType="decimal-pad"
        value={peso}
        onChangeText={setPeso}
      />

      <Text style={styles.label}>Altura (m)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: 1,75"
        keyboardType="decimal-pad"
        value={altura}
        onChangeText={setAltura}
      />

      {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

      <TouchableOpacity style={styles.botao} onPress={handleCalcular}>
        <Text style={styles.textoBotao}>CALCULAR</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botaoSecundario} onPress={() => navigation.navigate('Tabela')}>
        <Text style={styles.textoBotaoSecundario}>Ver tabela do IMC</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#F5F3FA' },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#5E35B1', textAlign: 'center' },
  subtitulo: { fontSize: 16, color: '#777', textAlign: 'center', marginBottom: 32 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 6, color: '#333' },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#D1C4E9',
    borderRadius: 10,
    padding: 14,
    fontSize: 18,
    marginBottom: 16,
  },
  erro: { color: '#E53935', marginBottom: 12, textAlign: 'center' },
  botao: { backgroundColor: '#5E35B1', padding: 16, borderRadius: 10, alignItems: 'center', marginTop: 8 },
  textoBotao: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  botaoSecundario: { padding: 16, alignItems: 'center', marginTop: 8 },
  textoBotaoSecundario: { color: '#5E35B1', fontSize: 16, textDecorationLine: 'underline' },
});
