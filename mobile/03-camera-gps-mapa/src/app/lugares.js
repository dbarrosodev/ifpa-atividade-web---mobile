import { useState, useRef, useCallback } from 'react';
import { View, Text, Image, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { File } from 'expo-file-system';
import { router, useFocusEffect } from 'expo-router';
import Botao from '../components/Botao';
import { carregarLugares, removerLugar } from '../storage/lugares';

const REGIAO_BRASIL = {
  latitude: -14.235,
  longitude: -51.925,
  latitudeDelta: 35,
  longitudeDelta: 35,
};

function regiaoDoLugar(lugar) {
  return {
    latitude: lugar.latitude,
    longitude: lugar.longitude,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };
}

function calcularDistancia(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const rad = Math.PI / 180;
  const dLat = (lat2 - lat1) * rad;
  const dLon = (lon2 - lon1) * rad;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * rad) *
      Math.cos(lat2 * rad) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function formatarDistancia(metros) {
  if (metros < 1000) {
    return `a ${Math.round(metros)} m de você`;
  }
  return `a ${(metros / 1000).toFixed(1)} km de você`;
}

export default function Lugares() {
  const [lugares, setLugares] = useState([]);
  const [carregado, setCarregado] = useState(false);
  const [selecionado, setSelecionado] = useState(null);
  const [minhaPosicao, setMinhaPosicao] = useState(null);
  const mapaRef = useRef(null);

  useFocusEffect(
    useCallback(() => {
      async function carregar() {
        const lista = await carregarLugares();
        setLugares(lista);
        setCarregado(true);
        if (lista.length > 0 && mapaRef.current) {
          mapaRef.current.animateToRegion(regiaoDoLugar(lista[lista.length - 1]), 800);
        }

        try {
          const { status } = await Location.requestForegroundPermissionsAsync();
          if (status === 'granted') {
            const pos = await Location.getCurrentPositionAsync({});
            setMinhaPosicao(pos.coords);
          }
        } catch (e) {}
      }
      carregar();
    }, [])
  );

  async function apagarLugar(lugar) {
    await removerLugar(lugar.id);
    try {
      new File(lugar.foto).delete();
    } catch (e) {}
    const lista = await carregarLugares();
    setLugares(lista);
    setSelecionado(null);
  }

  if (!carregado) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#1E6FD9" />
      </View>
    );
  }

  const regiaoInicial =
    lugares.length > 0 ? regiaoDoLugar(lugares[lugares.length - 1]) : REGIAO_BRASIL;

  return (
    <View style={styles.container}>
      <MapView ref={mapaRef} style={styles.mapa} initialRegion={regiaoInicial} showsUserLocation>
        {lugares.map((lugar) => (
          <Marker
            key={lugar.id}
            coordinate={{ latitude: lugar.latitude, longitude: lugar.longitude }}
            title={lugar.nome}
            onPress={() => setSelecionado(lugar)}
          />
        ))}
      </MapView>

      {lugares.length === 0 && (
        <View style={styles.aviso}>
          <Text style={styles.textoAviso}>
            Nenhum lugar registrado ainda. Toque no botão abaixo e tire sua primeira foto!
          </Text>
        </View>
      )}

      {selecionado && (
        <View style={styles.cartao}>
          <Image source={{ uri: selecionado.foto }} style={styles.foto} />
          <View style={styles.textos}>
            <Text style={styles.nome}>{selecionado.nome}</Text>
            <Text style={styles.detalhe}>
              {new Date(selecionado.data).toLocaleString('pt-BR')}
            </Text>
            <Text style={styles.detalhe}>
              {selecionado.latitude.toFixed(5)}, {selecionado.longitude.toFixed(5)}
            </Text>
            {minhaPosicao && (
              <Text style={styles.distancia}>
                {formatarDistancia(
                  calcularDistancia(
                    minhaPosicao.latitude,
                    minhaPosicao.longitude,
                    selecionado.latitude,
                    selecionado.longitude
                  )
                )}
              </Text>
            )}
            <Pressable style={styles.botaoApagar} onPress={() => apagarLugar(selecionado)}>
              <Text style={styles.textoApagar}>Apagar</Text>
            </Pressable>
          </View>
          <Pressable onPress={() => setSelecionado(null)}>
            <Text style={styles.fechar}>✕</Text>
          </Pressable>
        </View>
      )}

      <View style={styles.rodape}>
        <Botao texto="📷 Registrar novo lugar" aoPressionar={() => router.push('/novo')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapa: {
    flex: 1,
  },
  aviso: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    elevation: 4,
  },
  textoAviso: {
    fontSize: 15,
    textAlign: 'center',
    color: '#555555',
  },
  cartao: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 84,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    elevation: 6,
  },
  foto: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  textos: {
    flex: 1,
    marginLeft: 12,
  },
  nome: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
  },
  detalhe: {
    fontSize: 13,
    color: '#777777',
  },
  distancia: {
    fontSize: 13,
    color: '#1E6FD9',
    fontWeight: '600',
    marginTop: 2,
  },
  botaoApagar: {
    alignSelf: 'flex-start',
    marginTop: 6,
    backgroundColor: '#C62828',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  textoApagar: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  fechar: {
    fontSize: 20,
    padding: 8,
    color: '#888888',
  },
  rodape: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
  },
});
