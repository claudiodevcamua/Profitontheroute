import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import BottomTabBar from '../components/BottomTabBar';
import HeaderWithMenu from '../components/HeaderWithMenu';

export default function Perfil() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');

  const [novaSenha, setNovaSenha] = useState('');
  const [codigo, setCodigo] = useState('');

  // 🔥 BUSCAR PERFIL
  const carregarPerfil = async () => {
    try {
      setLoading(true);

      const res = await fetch('https://api.seuservidor.com/perfil');
      const data = await res.json();

      setUser(data);
      setNome(data.nome);
      setEmail(data.email);
    } catch {
      Alert.alert('Erro', 'Erro ao carregar perfil');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarPerfil();
  }, []);

  // 🔥 SALVAR PERFIL
  const salvarPerfil = async () => {
    try {
      setLoading(true);

      await fetch('https://api.seuservidor.com/perfil', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email }),
      });

      Alert.alert('Sucesso', 'Perfil atualizado');
      setModalVisible(false);
      carregarPerfil();
    } catch {
      Alert.alert('Erro', 'Erro ao salvar');
    } finally {
      setLoading(false);
    }
  };

  // 🔥 ENVIAR EMAIL (ALTERAR SENHA)
  const enviarCodigo = async () => {
    try {
      setLoading(true);

      await fetch('https://api.seuservidor.com/perfil/alterar-senha', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ senha: novaSenha }),
      });

      Alert.alert('Código enviado', 'Verifique seu email');
    } catch {
      Alert.alert('Erro', 'Erro ao enviar código');
    } finally {
      setLoading(false);
    }
  };

  // 🔥 CONFIRMAR CÓDIGO
  const confirmarCodigo = async () => {
    try {
      setLoading(true);

      await fetch('https://api.seuservidor.com/perfil/confirmar-codigo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ codigo }),
      });

      Alert.alert('Sucesso', 'Senha alterada');
      setNovaSenha('');
      setCodigo('');
    } catch {
      Alert.alert('Erro', 'Código inválido');
    } finally {
      setLoading(false);
    }
  };

  if (loading && !user) {
    return <ActivityIndicator style={{ marginTop: 50 }} />;
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <HeaderWithMenu title="Perfil" />

        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.nome?.charAt(0)}
            </Text>
          </View>

          <Text style={styles.name}>{user?.nome}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>

        {/* AÇÕES */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Conta</Text>

          <TouchableOpacity
            style={styles.item}
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.itemText}>Editar perfil</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.item}>
            <Text style={[styles.itemText, { color: 'red' }]}>
              Sair
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* 🔥 MODAL ESTILO UBER */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <Text style={styles.title}>Editar Perfil</Text>

            <TextInput
              placeholder="Nome"
              style={styles.input}
              value={nome}
              onChangeText={setNome}
            />

            <TextInput
              placeholder="Email"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
            />

            {/* SENHA */}
            <TextInput
              placeholder="Nova senha"
              style={styles.input}
              value={novaSenha}
              onChangeText={setNovaSenha}
              secureTextEntry
            />

            <TouchableOpacity style={styles.smallButton} onPress={enviarCodigo}>
              <Text>Enviar código</Text>
            </TouchableOpacity>

            <TextInput
              placeholder="Código do email"
              style={styles.input}
              value={codigo}
              onChangeText={setCodigo}
            />

            <TouchableOpacity style={styles.smallButton} onPress={confirmarCodigo}>
              <Text>Confirmar código</Text>
            </TouchableOpacity>

            {/* BOTÃO SALVAR */}
            <TouchableOpacity style={styles.saveButton} onPress={salvarPerfil}>
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.saveText}>Salvar</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.cancel}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <BottomTabBar />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { paddingHorizontal: 15, paddingBottom: 120 },

  header: { alignItems: 'center', marginBottom: 30 },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  avatarText: { color: '#fff', fontSize: 28, fontWeight: 'bold' },

  name: { fontSize: 20, fontWeight: 'bold' },
  email: { fontSize: 14, color: '#666' },

  section: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
  },

  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },

  item: {
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
  },

  itemText: { fontSize: 16 },

  // 🔥 MODAL
  modal: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },

  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  input: {
    backgroundColor: '#f1f1f1',
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },

  smallButton: {
    marginTop: 10,
    backgroundColor: '#ddd',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },

  saveButton: {
    marginTop: 20,
    backgroundColor: '#000',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
  },

  saveText: { color: '#fff', fontWeight: 'bold' },

  cancel: {
    textAlign: 'center',
    marginTop: 10,
    color: '#777',
  },
});