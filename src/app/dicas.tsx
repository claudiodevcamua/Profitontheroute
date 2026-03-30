import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import BottomTabBar from '../components/BottomTabBar';
import HeaderWithMenu from '../components/HeaderWithMenu';

//  MOCK (depois vem do banco)
const alertas = [
  { id: 1, texto: 'Trocar óleo em 500 km', tipo: 'warning' },
  { id: 2, texto: 'Pastilha de freio próxima do limite', tipo: 'danger' },
];

const dicas = [
  { id: 1, texto: 'Melhor horário: 18h às 22h' },
  { id: 2, texto: 'Região com mais corridas: Centro' },
  { id: 3, texto: 'Evite horários de pouco movimento (14h - 16h)' },
];

const meta = {
  objetivo: 800,
  atual: 450,
};

export default function Dicas() {
  const restante = meta.objetivo - meta.atual;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        <HeaderWithMenu title="Dicas e Alertas" />

        {/* 🔔 ALERTAS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Alertas</Text>

          {alertas.map((item) => (
            <View
              key={item.id}
              style={[
                styles.alertCard,
                item.tipo === 'danger' && { backgroundColor: '#ffe5e5' },
                item.tipo === 'warning' && { backgroundColor: '#fff3cd' },
              ]}
            >
              <Text style={styles.alertText}>{item.texto}</Text>
            </View>
          ))}
        </View>

        {/* 💡 DICAS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Dicas</Text>

          {dicas.map((item) => (
            <View key={item.id} style={styles.tipCard}>
              <Text>{item.texto}</Text>
            </View>
          ))}
        </View>

        {/* 🎯 META */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Meta semanal</Text>

          <View style={styles.metaCard}>
            <Text>Meta: R$ {meta.objetivo}</Text>
            <Text>Atual: R$ {meta.atual}</Text>
            <Text style={styles.restante}>
              Falta: R$ {restante}
            </Text>
          </View>
        </View>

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
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
    fontSize: 16,
  },
  alertCard: {
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  alertText: {
    fontWeight: 'bold',
  },
  tipCard: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  metaCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
  },
  restante: {
    marginTop: 5,
    fontWeight: 'bold',
    color: 'green',
  },
});