import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import MapView, { Polyline } from 'react-native-maps';
import BottomTabBar from '../components/BottomTabBar';
import HeaderWithMenu from '../components/HeaderWithMenu';
import FloatingRunButton from '../components/FloatingRunButton';

//  MOCK
const veiculo = {
  tipo: 'Carro',
  marca: 'Toyota',
  modelo: 'Corolla',
  custoKm: 0.65,
};

const ultimaCorrida = {
  valor: 25,
  distancia: 5.2,
  coordenadas: [
    { latitude: -3.7327, longitude: -38.5270 },
    { latitude: -3.7335, longitude: -38.5250 },
    { latitude: -3.7350, longitude: -38.5200 },
  ],
};

export default function Home() {
  return (
    <View style={styles.container}>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom: 120,
          },
        ]}
      >

        <HeaderWithMenu title="Profit Route" />

        {/* 🚗 VEÍCULO */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Veículo</Text>

          <Text>
            {veiculo.tipo} - {veiculo.marca} {veiculo.modelo}
          </Text>

          <Text style={styles.highlight}>
            Custo por km: R$ {veiculo.custoKm}
          </Text>
        </View>

        {/* 🚕 ÚLTIMA CORRIDA */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Última corrida</Text>

          <View style={styles.row}>
            <Text>R$ {ultimaCorrida.valor}</Text>
            <Text>{ultimaCorrida.distancia} km</Text>
          </View>

          <MapView
            style={styles.map}
            initialRegion={{
              latitude: ultimaCorrida.coordenadas[0].latitude,
              longitude: ultimaCorrida.coordenadas[0].longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
            scrollEnabled={false}
            zoomEnabled={false}
          >
            <Polyline
              coordinates={ultimaCorrida.coordenadas}
              strokeWidth={3}
            />
          </MapView>
        </View>

        {/* 📢 ANÚNCIO */}
        <View style={styles.ad}>
          <Text style={{ color: '#666' }}>
            Espaço para anúncio
          </Text>
        </View>

      </ScrollView>

      <BottomTabBar />
      <FloatingRunButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },

  content: {
    paddingHorizontal: 15,
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },

  cardTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
  },

  highlight: {
    marginTop: 5,
    fontWeight: 'bold',
    color: 'green',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  map: {
    height: 120,
    borderRadius: 10,
  },

  ad: {
    height: 100,
    backgroundColor: '#ddd',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});