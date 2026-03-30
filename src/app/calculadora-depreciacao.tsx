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

export default function Depreciacao() {
  const [valorCompra, setValorCompra] = useState('');
  const [valorAtual, setValorAtual] = useState('');
  const [ano, setAno] = useState('');
  const [kmAtual, setKmAtual] = useState('');
  const [kmMes, setKmMes] = useState('');
  const [resultado, setResultado] = useState<any>(null);

  const calcular = () => {
    const compra = Number(valorCompra.replace(',', '.'));
    const atual = Number(valorAtual.replace(',', '.'));
    const anoVeiculo = Number(ano);
    const km = Number(kmAtual.replace(',', '.'));
    const kmMensal = Number(kmMes.replace(',', '.'));

    if (!compra || !atual || !anoVeiculo || !km) return;

    const anoAtual = new Date().getFullYear();
    const idade = anoAtual - anoVeiculo;

    const depreciacaoTotal = compra - atual;
    const depreciacaoAno = depreciacaoTotal / (idade || 1);
    const depreciacaoMes = depreciacaoAno / 12;
    const depreciacaoKm = depreciacaoTotal / (km || 1);

    setResultado({
      depreciacaoTotal,
      depreciacaoAno,
      depreciacaoMes,
      depreciacaoKm,
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        <HeaderWithMenu title="Depreciação do Veículo" />

        {/* VALOR COMPRA */}
        <TextInput
          placeholder="Valor de compra (R$)"
          style={styles.input}
          keyboardType="numeric"
          value={valorCompra}
          onChangeText={setValorCompra}
        />

        {/*  VALOR ATUAL */}
        <TextInput
          placeholder="Valor atual (R$)"
          style={styles.input}
          keyboardType="numeric"
          value={valorAtual}
          onChangeText={setValorAtual}
        />

        {/*  ANO */}
        <TextInput
          placeholder="Ano do veículo"
          style={styles.input}
          keyboardType="numeric"
          value={ano}
          onChangeText={setAno}
        />

        {/*  KM TOTAL */}
        <TextInput
          placeholder="Km atual do veículo"
          style={styles.input}
          keyboardType="numeric"
          value={kmAtual}
          onChangeText={setKmAtual}
        />

        {/*  KM MENSAL */}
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

        {/*  RESULTADO */}
        {resultado && (
          <View style={styles.result}>
            <Text>
              Depreciação total: R$ {resultado.depreciacaoTotal.toFixed(2)}
            </Text>

            <Text>
              Depreciação por ano: R$ {resultado.depreciacaoAno.toFixed(2)}
            </Text>

            <Text>
              Depreciação por mês: R$ {resultado.depreciacaoMes.toFixed(2)}
            </Text>

            <Text style={{ marginTop: 10, fontWeight: 'bold' }}>
              Depreciação por km: R$ {resultado.depreciacaoKm.toFixed(4)}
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