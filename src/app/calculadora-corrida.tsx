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

//  MOCK (depois vem do veículo salvo)
const custoKmVeiculo = 0.65;

export default function CalculadoraCorrida() {
  const [valor, setValor] = useState('');
  const [distancia, setDistancia] = useState('');
  const [resultado, setResultado] = useState<any>(null);

  const calcular = () => {
    const v = Number(valor.replace(',', '.'));
    const d = Number(distancia.replace(',', '.'));

    if (!v || !d) return;

    const ganhoKm = v / d;
    const custoTotal = d * custoKmVeiculo;
    const lucro = v - custoTotal;

    setResultado({
      ganhoKm,
      custoTotal,
      lucro,
      vale: lucro > 0,
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        <HeaderWithMenu title="Calcular Corrida" />

        {/*  VALOR */}
        <TextInput
          placeholder="Valor da corrida (R$)"
          style={styles.input}
          keyboardType="numeric"
          value={valor}
          onChangeText={setValor}
        />

        {/*  DISTÂNCIA */}
        <TextInput
          placeholder="Distância (km)"
          style={styles.input}
          keyboardType="numeric"
          value={distancia}
          onChangeText={setDistancia}
        />

        {/*  CUSTO FIXO */}
        <View style={styles.info}>
          <Text>Custo do veículo:</Text>
          <Text>R$ {custoKmVeiculo}/km</Text>
        </View>

        {/*  BOTÃO */}
        <TouchableOpacity style={styles.button} onPress={calcular}>
          <Text style={styles.buttonText}>Calcular</Text>
        </TouchableOpacity>

        {/*  RESULTADO */}
        {resultado && (
          <View style={styles.result}>
            <Text>Ganho por km: R$ {resultado.ganhoKm.toFixed(2)}</Text>
            <Text>Custo total: R$ {resultado.custoTotal.toFixed(2)}</Text>
            <Text>Lucro: R$ {resultado.lucro.toFixed(2)}</Text>

            <Text
              style={{
                marginTop: 10,
                fontWeight: 'bold',
                color: resultado.vale ? 'green' : 'red',
              }}
            >
              {resultado.vale
                ? '✔ Vale a pena'
                : '✖ Prejuízo'}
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
  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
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