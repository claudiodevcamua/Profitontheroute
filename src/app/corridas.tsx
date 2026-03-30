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

//  MOCK (depois vem do banco)
const corridas = [
  {
    id: 1,
    valor: 25,
    distancia: 5.2,
    duracao: '12 min',
    coordenadas: [
      { latitude: -3.7327, longitude: -38.5270 },
      { latitude: -3.7335, longitude: -38.5250 },
      { latitude: -3.7350, longitude: -38.5200 },
    ],
  },
  {
    id: 2,
    valor: 18,
    distancia: 3.8,
    duracao: '9 min',
    coordenadas: [
      { latitude: -3.7400, longitude: -38.5300 },
      { latitude: -3.7420, longitude: -38.5280 },
    ],
  },
];

export default function Corridas() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        <HeaderWithMenu title="Corridas" />

        {corridas.map((corrida) => (
          <View key={corrida.id} style={styles.card}>

            {/*  INFO */}
            <View style={styles.row}>
              <Text style={styles.valor}>R$ {corrida.valor}</Text>
              <Text>{corrida.distancia} km</Text>
              <Text>{corrida.duracao}</Text>
            </View>

            {/*  MAPA */}
            <MapView
              style={styles.map}
              initialRegion={{
                latitude: corrida.coordenadas[0].latitude,
                longitude: corrida.coordenadas[0].longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
              scrollEnabled={false}
              zoomEnabled={false}
            >
              <Polyline
                coordinates={corrida.coordenadas}
                strokeWidth={3}
              />
            </MapView>

          </View>
        ))}

      </ScrollView>

      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    paddingHorizontal: 15,
    paddingBottom: 120,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  valor: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  map: {
    height: 150,
    borderRadius: 10,
  },
});