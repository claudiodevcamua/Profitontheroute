import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import BottomTabBar from '../components/BottomTabBar';
import HeaderWithMenu from '../components/HeaderWithMenu';

export default function Configuracoes() {
  const [idioma, setIdioma] = useState('Português');
  const [moeda, setMoeda] = useState('BRL (R$)');
  const [unidade, setUnidade] = useState('Km');
  const [notificacoes, setNotificacoes] = useState(true);
  const [temaEscuro, setTemaEscuro] = useState(false);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        <HeaderWithMenu title="Configurações" />

        {/* IDIOMA */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Idioma</Text>

          <TouchableOpacity
            style={styles.item}
            onPress={() => setIdioma('Português')}
          >
            <Text>Português</Text>
            <Text>{idioma === 'Português' ? '✓' : ''}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.item}
            onPress={() => setIdioma('English')}
          >
            <Text>English</Text>
            <Text>{idioma === 'English' ? '✓' : ''}</Text>
          </TouchableOpacity>
        </View>

        {/*  MOEDA */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Moeda</Text>

          <TouchableOpacity
            style={styles.item}
            onPress={() => setMoeda('BRL (R$)')}
          >
            <Text>Real (R$)</Text>
            <Text>{moeda === 'BRL (R$)' ? '✓' : ''}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.item}
            onPress={() => setMoeda('USD ($)')}
          >
            <Text>Dólar ($)</Text>
            <Text>{moeda === 'USD ($)' ? '✓' : ''}</Text>
          </TouchableOpacity>
        </View>

        {/*  UNIDADE */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Distância</Text>

          <TouchableOpacity
            style={styles.item}
            onPress={() => setUnidade('Km')}
          >
            <Text>Quilômetros (Km)</Text>
            <Text>{unidade === 'Km' ? '✓' : ''}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.item}
            onPress={() => setUnidade('Milhas')}
          >
            <Text>Milhas</Text>
            <Text>{unidade === 'Milhas' ? '✓' : ''}</Text>
          </TouchableOpacity>
        </View>

        {/*  NOTIFICAÇÕES */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notificações</Text>

          <View style={styles.item}>
            <Text>Ativar notificações</Text>
            <Switch
              value={notificacoes}
              onValueChange={setNotificacoes}
            />
          </View>
        </View>

        {/*  TEMA */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tema</Text>

          <View style={styles.item}>
            <Text>Modo escuro</Text>
            <Switch
              value={temaEscuro}
              onValueChange={setTemaEscuro}
            />
          </View>
        </View>

        {/*  BACKUP */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Backup</Text>

          <TouchableOpacity style={styles.item}>
            <Text>Salvar na nuvem</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.item}>
            <Text>Restaurar dados</Text>
          </TouchableOpacity>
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
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
  },
});