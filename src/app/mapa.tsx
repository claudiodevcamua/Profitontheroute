import * as Location from 'expo-location';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import BottomTabBar from '../components/BottomTabBar';
import HeaderWithMenu from '../components/HeaderWithMenu';

export default function Mapa() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [loading, setLoading] = useState(true);

  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = async () => {
    //  pedir permissão
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted') {
      alert('Permissão de localização negada');
      setLoading(false);
      return;
    }

    //  pegar localização atual
    const currentLocation = await Location.getCurrentPositionAsync({});
    setLocation(currentLocation);
    setLoading(false);

    //  acompanhar em tempo real
    Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        timeInterval: 3000,
        distanceInterval: 5,
      },
      (newLocation) => {
        setLocation(newLocation);

        // move o mapa junto
        mapRef.current?.animateToRegion({
          latitude: newLocation.coords.latitude,
          longitude: newLocation.coords.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        });
      }
    );
  };

  if (loading || !location) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
        <Text>Carregando localização...</Text>
      </View>
    );
  }

  const region: Region = {
    latitude: location.coords.latitude,
    longitude: location.coords.longitude,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };

  return (
    <View style={styles.container}>
      
      <HeaderWithMenu title="Mapa" />

      {/*  MAPA */}
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={region}
        showsUserLocation
      >
        {/*  SUA LOCALIZAÇÃO */}
        <Marker
          coordinate={{
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          }}
          title="Você está aqui"
        />

        {/*  EXEMPLOS */}
        <Marker
          coordinate={{ latitude: -3.7327, longitude: -38.5270 }}
          title="Alta demanda"
          description="Muitas corridas aqui"
        />

        <Marker
          coordinate={{ latitude: -3.735, longitude: -38.51 }}
          title="Boa região"
          description="Boa média de ganhos"
        />
      </MapView>

      {/*  Overlay */}
      <View style={styles.overlay}>
        <Text style={styles.text}>Mapa em tempo real</Text>
      </View>

      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    top: 50,
    left: 20,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    elevation: 5,
  },
  text: {
    fontWeight: 'bold',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});