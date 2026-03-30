import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import BottomTabBar from '../components/BottomTabBar';
import HeaderWithMenu from '../components/HeaderWithMenu';

// 🔥 mock (depois vem do banco)
const data = {
  lucroBruto: 350,
  gastos: 120,
  lucroLiquido: 230,
  ganhoKm: 1.5,
  ganhoHora: 25,

  porPeriodo: {
    dia: 120,
    semana: 650,
    mes: 2400,
  },
};

export default function Ganhos() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        
        <HeaderWithMenu title="Ganhos e Gastos" />

        {/* 💰 RESUMO */}
        <View style={styles.grid}>
          <View style={styles.card}>
            <Text style={styles.label}>Lucro Bruto</Text>
            <Text style={styles.value}>R$ {data.lucroBruto}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Gastos</Text>
            <Text style={[styles.value, { color: 'red' }]}>
              R$ {data.gastos}
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Lucro Líquido</Text>
            <Text style={[styles.value, { color: 'green' }]}>
              R$ {data.lucroLiquido}
            </Text>
          </View>
        </View>

        {/* 📊 MÉTRICAS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Desempenho</Text>

          <View style={styles.item}>
            <Text>Ganho por km</Text>
            <Text>R$ {data.ganhoKm}</Text>
          </View>

          <View style={styles.item}>
            <Text>Ganho por hora</Text>
            <Text>R$ {data.ganhoHora}</Text>
          </View>
        </View>

        {/* 📅 GANHOS POR PERÍODO */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ganhos por período</Text>

          <View style={styles.item}>
            <Text>Hoje</Text>
            <Text>R$ {data.porPeriodo.dia}</Text>
          </View>

          <View style={styles.item}>
            <Text>Semana</Text>
            <Text>R$ {data.porPeriodo.semana}</Text>
          </View>

          <View style={styles.item}>
            <Text>Mês</Text>
            <Text>R$ {data.porPeriodo.mes}</Text>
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  card: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  label: {
    color: '#666',
  },
  value: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5,
  },
  section: {
    marginTop: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 10,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
  },
});