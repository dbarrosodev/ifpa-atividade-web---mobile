import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { TAMANHOS, ACOMPANHAMENTOS, LIMITE_GRATIS, PRECO_EXTRA, formatarReais } from '../utils/cardapio';

export default function MontarPedidoScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [tamanho, setTamanho] = useState(null);
  const [extras, setExtras] = useState([]);
  const [cupom, setCupom] = useState('');
  const [erro, setErro] = useState('');

  function alternarExtra(item) {
    if (extras.includes(item)) {
      setExtras(extras.filter((extra) => extra !== item));
    } else {
      setExtras([...extras, item]);
    }
  }

  function handleFinalizar() {
    if (nome.trim() === '') {
      setErro('Digite seu nome.');
      return;
    }

    if (!tamanho) {
      setErro('Escolha o tamanho do açaí.');
      return;
    }

    setErro('');
    navigation.navigate('Resumo', {
      nome: nome.trim(),
      tamanho: tamanho,
      extras: extras,
      cupom: cupom.trim(),
    });
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Seu nome</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: Maria"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>Escolha o tamanho</Text>
      {TAMANHOS.map((item) => {
        const selecionado = tamanho?.id === item.id;
        return (
          <TouchableOpacity
            key={item.id}
            style={[styles.opcao, selecionado && styles.selecionado]}
            onPress={() => setTamanho(item)}
          >
            <Text style={[styles.textoOpcao, selecionado && styles.textoSelecionado]}>
              {item.nome}
            </Text>
            <Text style={[styles.textoOpcao, selecionado && styles.textoSelecionado]}>
              {formatarReais(item.preco)}
            </Text>
          </TouchableOpacity>
        );
      })}

      <Text style={styles.label}>
        Acompanhamentos ({extras.length} selecionados — até {LIMITE_GRATIS} grátis, depois {formatarReais(PRECO_EXTRA)} cada)
      </Text>
      <View style={styles.gradeExtras}>
        {ACOMPANHAMENTOS.map((item) => {
          const selecionado = extras.includes(item);
          return (
            <TouchableOpacity
              key={item}
              style={[styles.extraBotao, selecionado && styles.selecionado]}
              onPress={() => alternarExtra(item)}
            >
              <Text style={[styles.textoExtra, selecionado && styles.textoSelecionado]}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.label}>Cupom de desconto (opcional)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: CALOURO"
        autoCapitalize="characters"
        value={cupom}
        onChangeText={setCupom}
      />

      {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

      <TouchableOpacity style={styles.botao} onPress={handleFinalizar}>
        <Text style={styles.textoBotao}>Finalizar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#F8F2FB', flexGrow: 1 },
  label: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 8, marginTop: 8 },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#CE93D8',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 12,
  },
  opcao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#CE93D8',
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
  },
  gradeExtras: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  extraBotao: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#CE93D8',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 4,
  },
  selecionado: {
    backgroundColor: '#6A1B9A',
    borderColor: '#6A1B9A',
  },
  textoOpcao: { fontSize: 16, color: '#333', fontWeight: '500' },
  textoExtra: { fontSize: 14, color: '#333' },
  textoSelecionado: { color: '#fff', fontWeight: 'bold' },
  erro: { color: '#E53935', textAlign: 'center', marginVertical: 10, fontSize: 15 },
  botao: {
    backgroundColor: '#6A1B9A',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  textoBotao: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
