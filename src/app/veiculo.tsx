import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import BottomTabBar from '../components/BottomTabBar';
import HeaderWithMenu from '../components/HeaderWithMenu';
import { getAnos, getMarcas, getModelos } from '../services/fipe';

type Peca = {
  nome: string;
  duracaoKm: string;
  valor: string;
};

export default function Veiculo() {
  const router = useRouter();

  const [marcas, setMarcas] = useState<any[]>([]);
  const [modelos, setModelos] = useState<any[]>([]);
  const [anos, setAnos] = useState<any[]>([]);

  const [buscaMarca, setBuscaMarca] = useState('');
  const [buscaModelo, setBuscaModelo] = useState('');

  const [marcaId, setMarcaId] = useState('');
  const [modeloId, setModeloId] = useState('');

  const [marca, setMarca] = useState('');
  const [modelo, setModelo] = useState('');
  const [ano, setAno] = useState('');

  const [loadingFipe, setLoadingFipe] = useState(false);
  const [step, setStep] = useState(0);

  const [placa, setPlaca] = useState('');
  const [consumo, setConsumo] = useState('');
  const [ipva, setIpva] = useState('');
  const [licenciamento, setLicenciamento] = useState('');
  const [seguro, setSeguro] = useState('');
  const [loading, setLoading] = useState(false);

  const [pecas, setPecas] = useState<Peca[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        setLoadingFipe(true);
        const data = await getMarcas();
        setMarcas(data);
      } catch {
        Alert.alert('Erro', 'Erro ao carregar marcas');
      } finally {
        setLoadingFipe(false);
      }
    };
    load();
  }, []);

  const selecionarMarca = async (m: any) => {
    setMarca(m.nome);
    setMarcaId(m.codigo);

    setModelo('');
    setAno('');
    setModelos([]);
    setAnos([]);

    try {
      setLoadingFipe(true);
      const data = await getModelos(m.codigo);
      setModelos(data.modelos || data);
      setStep(1);
    } catch {
      Alert.alert('Erro', 'Erro ao carregar modelos');
    } finally {
      setLoadingFipe(false);
    }
  };

  const selecionarModelo = async (m: any) => {
    setModelo(m.nome);
    setModeloId(m.codigo);

    try {
      setLoadingFipe(true);
      const data = await getAnos(marcaId, m.codigo);
      setAnos(data);
      setStep(2);
    } catch {
      Alert.alert('Erro', 'Erro ao carregar anos');
    } finally {
      setLoadingFipe(false);
    }
  };

  const marcasFiltradas = marcas.filter((m) =>
    m.nome.toLowerCase().includes(buscaMarca.toLowerCase())
  );

  const modelosFiltrados = modelos.filter((m) =>
    m.nome.toLowerCase().includes(buscaModelo.toLowerCase())
  );

  const formatKm = (v: string) =>
    v.replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  const formatMoney = (v: string) => {
    const n = Number(v.replace(/\D/g, '')) / 100;
    return n.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  };

  const parseNumber = (v: string) =>
    Number(v.replace(/[^\d,]/g, '').replace(/\./g, '').replace(',', '.'));

  const adicionarPeca = () =>
    setPecas([...pecas, { nome: '', duracaoKm: '', valor: '' }]);

  const atualizarPeca = (i: number, campo: keyof Peca, valor: string) => {
    const novas = [...pecas];

    if (campo === 'duracaoKm') valor = formatKm(valor);
    if (campo === 'valor') valor = formatMoney(valor);

    novas[i][campo] = valor;
    setPecas(novas);
  };

  // 🔥 PAYLOAD LIMPO
  const montarPayload = () => ({
    veiculo: {
      marca,
      modelo,
      ano,
      placa,
      consumo: Number(consumo),
    },
    custos: {
      ipva: parseNumber(ipva),
      licenciamento: parseNumber(licenciamento),
      seguro: parseNumber(seguro),
    },
    pecas: pecas.map((p) => ({
      nome: p.nome,
      duracaoKm: Number(p.duracaoKm.replace(/\D/g, '')),
      valor: parseNumber(p.valor),
    })),
  });

  const salvar = async () => {
    if (!marca || !modelo || !ano || !placa || !consumo) {
      Alert.alert('Erro', 'Preencha os campos obrigatórios');
      return;
    }

    const payload = montarPayload();

    console.log('📦 PAYLOAD:', payload);

    setLoading(true);

    try {
      const response = await fetch('https://api.seuservidor.com/veiculo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error();

      Alert.alert('Sucesso', 'Veículo salvo!');
      router.replace('/');
    } catch {
      Alert.alert('Erro', 'Falha ao enviar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <HeaderWithMenu title="Cadastro do Veículo" />

        {loadingFipe && <ActivityIndicator />}

        {/* STEP 3 FORM (mantive seu fluxo) */}
        {step === 3 && (
          <>
            <TextInput
              placeholder="Placa"
              style={styles.input}
              value={placa}
              onChangeText={setPlaca}
            />

            <TextInput
              placeholder="Consumo (km/l)"
              style={styles.input}
              value={consumo}
              onChangeText={setConsumo}
              keyboardType="numeric"
            />

            <TextInput
              placeholder="IPVA"
              style={styles.input}
              value={ipva}
              onChangeText={(t) => setIpva(formatMoney(t))}
            />

            <TextInput
              placeholder="Licenciamento"
              style={styles.input}
              value={licenciamento}
              onChangeText={(t) => setLicenciamento(formatMoney(t))}
            />

            <TextInput
              placeholder="Seguro"
              style={styles.input}
              value={seguro}
              onChangeText={(t) => setSeguro(formatMoney(t))}
            />

            <Text style={styles.subtitle}>Peças</Text>

            {pecas.map((p, i) => (
              <View key={i} style={styles.card}>
                <TextInput
                  placeholder="Nome"
                  style={styles.input}
                  value={p.nome}
                  onChangeText={(t) => atualizarPeca(i, 'nome', t)}
                />

                <TextInput
                  placeholder="Duração KM"
                  style={styles.input}
                  value={p.duracaoKm}
                  onChangeText={(t) => atualizarPeca(i, 'duracaoKm', t)}
                />

                <TextInput
                  placeholder="Valor"
                  style={styles.input}
                  value={p.valor}
                  onChangeText={(t) => atualizarPeca(i, 'valor', t)}
                />
              </View>
            ))}

            <TouchableOpacity style={styles.addButton} onPress={adicionarPeca}>
              <Text>+ Peça</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.saveButton} onPress={salvar}>
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.saveText}>Salvar</Text>
              )}
            </TouchableOpacity>
          </>
        )}
      </ScrollView>

      <BottomTabBar />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { paddingHorizontal: 15, paddingBottom: 150 },

  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },

  subtitle: { fontSize: 18, marginTop: 20 },

  card: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },

  addButton: {
    backgroundColor: '#ddd',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },

  saveButton: {
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },

  saveText: { color: '#fff', fontWeight: 'bold' },
});