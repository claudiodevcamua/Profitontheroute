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

export default function CalculadoraCombustivel() {
  const [litros, setLitros] = useState('');
  const [valor, setValor] = useState('');
  const [km, setKm] = useState('');
  const [resultado, setResultado] = useState<any>(null);

  const calcular = () => {
    const l = Number(litros.replace(',', '.'));
    const v = Number(valor.replace(',', '.'));
    const k = Number(km.replace(',', '.'));

    if (!l || !v || !k) return;

    const consumo = k / l; // km por litro
    const valorLitro = v / l;
    const custoKm = v / k;

    setResultado({
      consumo,
      valorLitro,
      custoKm,
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        <HeaderWithMenu title="Calcular Combustível" />

        {/*  LITROS */}
        <TextInput
          placeholder="Litros abastecidos"
          style={styles.input}
          keyboardType="numeric"
          value={litros}
          onChangeText={setLitros}
        />

        {/*  VALOR */}
        <TextInput
          placeholder="Valor total (R$)"
          style={styles.input}
          keyboardType="numeric"
          value={valor}
          onChangeText={setValor}
        />

        {/*  KM */}
        <TextInput
          placeholder="Km rodados"
          style={styles.input}
          keyboardType="numeric"
          value={km}
          onChangeText={setKm}
        />

        {/*  BOTÃO */}
        <TouchableOpacity style={styles.button} onPress={calcular}>
          <Text style={styles.buttonText}>Calcular</Text>
        </TouchableOpacity>

        {/*  RESULTADO */}
        {resultado && (
          <View style={styles.result}>
            <Text>
              Consumo: {resultado.consumo.toFixed(2)} km/l
            </Text>

            <Text>
              Valor por litro: R$ {resultado.valorLitro.toFixed(2)}
            </Text>

            <Text>
              Custo por km: R$ {resultado.custoKm.toFixed(2)}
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