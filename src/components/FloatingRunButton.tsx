import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import React, { useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import {
  Alert,
  Animated,
  Modal,
  PanResponder,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Dimensions,
} from 'react-native';

const TASK_NAME = 'BACKGROUND_LOCATION_TASK';

let locations: Location.LocationObject[] = [];

// ✅ TASK ASYNC (CORRIGIDO)
TaskManager.defineTask(TASK_NAME, async ({ data, error }: any) => {
  if (error) return;

  if (data) {
    const { locations: newLocations } = data;
    locations = [...locations, ...newLocations];
  }
});

// 📏 DISTÂNCIA
const getDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;

  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
};

export default function FloatingRunButton() {
  const [running, setRunning] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [valor, setValor] = useState('');

  const screen = Dimensions.get('window');

  // ✅ posição inicial segura (sempre visível)
  const pan = useRef(
    new Animated.ValueXY({
      x: screen.width / 2 - 100,
      y: screen.height - 200,
    })
  ).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gesture) => {
        return Math.abs(gesture.dx) > 10 || Math.abs(gesture.dy) > 10;
      },

      onPanResponderGrant: () => {
        pan.setOffset({
          x: (pan.x as any)._value,
          y: (pan.y as any)._value,
        });
        pan.setValue({ x: 0, y: 0 });
      },

      onPanResponderMove: Animated.event(
        [null, { dx: pan.x, dy: pan.y }],
        { useNativeDriver: false }
      ),

      onPanResponderRelease: () => {
        pan.flattenOffset();
      },
    })
  ).current;

  // 🔐 PERMISSÃO
  const pedirPermissao = async () => {
    const { status: fg } = await Location.requestForegroundPermissionsAsync();
    const { status: bg } = await Location.requestBackgroundPermissionsAsync();

    if (fg !== 'granted' || bg !== 'granted') {
      Alert.alert('Permissão necessária', 'Ative o GPS');
      return false;
    }

    return true;
  };

  // ▶️ INICIAR
  const iniciar = async () => {
    const ok = await pedirPermissao();
    if (!ok) return;

    locations = [];

    await Location.startLocationUpdatesAsync(TASK_NAME, {
      accuracy: Location.Accuracy.High,
      timeInterval: 3000,
      distanceInterval: 5,
      foregroundService: {
        notificationTitle: 'Corrida ativa',
        notificationBody: 'Rastreamento em andamento',
      },
    });

    setRunning(true);
  };

  // ⏹ FINALIZAR
  const finalizar = async () => {
    await Location.stopLocationUpdatesAsync(TASK_NAME);
    setRunning(false);
    setModalVisible(true);
  };

  // 📏 KM
  const calcularDistancia = () => {
    let total = 0;

    for (let i = 1; i < locations.length; i++) {
      const prev = locations[i - 1].coords;
      const curr = locations[i].coords;

      total += getDistance(
        prev.latitude,
        prev.longitude,
        curr.latitude,
        curr.longitude
      );
    }

    return total;
  };

  // 💾 SALVAR
  const salvar = async () => {
    const km = calcularDistancia();

    Alert.alert(
      'Corrida salva',
      `Distância: ${km.toFixed(2)} km\nValor: R$ ${Number(valor).toFixed(2)}`
    );

    setValor('');
    setModalVisible(false);
  };

  return (
    <>
      {/* 🔥 BOTÃO FLUTUANTE */}
      <Animated.View
        style={[
          styles.floating,
          { transform: pan.getTranslateTransform() },
        ]}
        {...panResponder.panHandlers}
      >
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={running ? finalizar : iniciar}
          style={[styles.button, running && styles.buttonRunning]}
        >
         <Ionicons
  name={running ? 'stop' : 'play'}
  size={28}
  color="#fff"
/>
        </TouchableOpacity>
      </Animated.View>

      {/* 🧾 MODAL */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modal}>
          <View style={styles.card}>
            <Text style={styles.modalTitle}>Finalizar corrida</Text>

            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={valor}
              onChangeText={setValor}
              placeholder="Digite o valor (R$)"
            />

            <TouchableOpacity style={styles.save} onPress={salvar}>
              <Text style={styles.saveText}>Salvar corrida</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  floating: {
    position: 'absolute',
    zIndex: 9999,
    elevation: 9999,
  },

  button: {
  width: 70,
  height: 70,
  borderRadius: 35,
  backgroundColor: '#1a24b4',
  justifyContent: 'center',
  alignItems: 'center',
  elevation: 10,

  shadowColor: '#a5bd3c',
  shadowOpacity: 0.3,
  shadowRadius: 5,
  shadowOffset: { width: 0, height: 3 },
},

  buttonRunning: {
    backgroundColor: '#ff3b30',
  },

  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#ccc',
    fontSize: 12,
    marginTop: 2,
  },

  modal: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: '#00000088',
  },

  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  input: {
    backgroundColor: '#eee',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },

  save: {
    backgroundColor: '#000',
    padding: 16,
    borderRadius: 12,
    marginTop: 15,
    alignItems: 'center',
  },

  saveText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});