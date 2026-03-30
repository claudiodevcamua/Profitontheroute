import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import BottomTabBar from '../components/BottomTabBar';
import HeaderWithMenu from '../components/HeaderWithMenu';

export default function CustosAnuais() {
  const [ipva, setIpva] = useState('');
  const [seguro, setSeguro] = useState('');
  const [manutencao, setManutencao] = useState('');
  const [combustivelMensal, setCombustivelMensal] = useState('');
  const [outros, setOutros] = useState('');
  const [kmMes, setKmMes] = useState('');
  const [resultado, setResultado] = useState<any>(null);

  const calcular = () => {
    const ipvaNum = Number(ipva.replace(',', '.'));
    const seguroNum = Number(seguro.replace(',', '.'));
    const manutNum = Number(manutencao.replace(',', '.'));
    const combMensal = Number(combustivelMensal.replace(',', '.'));
    const outrosNum = Number(outros.replace(',', '.'));
    const kmMensal = Number(kmMes.replace(',', '.'));

    if (!kmMensal) return;

    const combustivelAnual = combMensal * 12;

    const totalAnual =
      ipvaNum +
      seguroNum +
      manutNum +
      combustivelAnual +
      outrosNum;

    const custoMensal = totalAnual / 12;
    const kmAnual = kmMensal * 12;
    const custoKm = totalAnual / (kmAnual || 1);

    setResultado({
      totalAnual,
      custoMensal,
      custoKm,
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        <HeaderWithMenu title="Custos Anuais" />

        {/* IPVA */}
        <TextInput
          placeholder="IPVA anual (R$)"
          style={styles.input}
          keyboardType="numeric"
          value={ipva}
          onChangeText={setIpva}
        />

        {/* SEGURO */}
        <TextInput
          placeholder="Seguro anual (R$)"
          style={styles.input}
          keyboardType="numeric"
          value={seguro}
          onChangeText={setSeguro}
        />

        {/*  MANUTENÇÃO */}
        <TextInput
          placeholder="Manutenção anual (R$)"
          style={styles.input}
          keyboardType="numeric"
          value={manutencao}
          onChangeText={setManutencao}
        />

        {/*  COMBUSTÍVEL */}
        <TextInput
          placeholder="Gasto com combustível por mês (R$)"
          style={styles.input}
          keyboardType="numeric"
          value={combustivelMensal}
          onChangeText={setCombustivelMensal}
        />

        {/*  OUTROS */}
        <TextInput
          placeholder="Outros custos (R$)"
          style={styles.input}
          keyboardType="numeric"
          value={outros}
          onChangeText={setOutros}
        />

        {/*  KM */}
        <TextInput
          placeholder="Km rodado por mês"
          style={styles.input}
          keyboardType="numeric"
          value={kmMes}
          onChangeText={setKmMes}
        />

        {/*  BOTÃO */}
        <TouchableOpacity style={styles.button} onPress={calcular}>
          <Text style={styles.buttonText}>Calcular</Text>
        </TouchableOpacity>

        {/* RESULTADO */}
        {resultado && (
          <View style={styles.result}>
            <Text>
              Custo anual: R$ {resultado.totalAnual.toFixed(2)}
            </Text>

            <Text>
              Custo mensal: R$ {resultado.custoMensal.toFixed(2)}
            </Text>

            <Text style={{ marginTop: 10, fontWeight: 'bold' }}>
              Custo por km: R$ {resultado.custoKm.toFixed(3)}
            </Text>
          </View>
        )}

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
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  result: {
    marginTop: 20,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
  },
});