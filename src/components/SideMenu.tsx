import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';

type Props = {
  visible: boolean;
  onClose: () => void;
};

export default function SideMenu({ visible, onClose }: Props) {
  const router = useRouter();

  if (!visible) return null;

  const navigate = (route: string) => {
    router.replace(`/${route}`);
    onClose();
  };

  return (
    <View style={styles.overlay}>
      
      <View style={styles.menu}>
        
        <Text style={styles.title}>Menu</Text>

        {/* 📱 PÁGINAS */}
        <Text style={styles.section}>Navegação</Text>

        <TouchableOpacity onPress={() => navigate('home')}>
          <Text style={styles.item}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigate('ganhos')}>
          <Text style={styles.item}>Ganhos</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigate('corridas')}>
          <Text style={styles.item}>Corridas</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigate('mapa')}>
          <Text style={styles.item}>Mapa</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigate('veiculo')}>
          <Text style={styles.item}>Veículo</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigate('dicas')}>
          <Text style={styles.item}>Dicas</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigate('configuracoes')}>
          <Text style={styles.item}>Configurações</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigate('perfil')}>
          <Text style={styles.item}>Perfil</Text>
        </TouchableOpacity>

        {/*  FERRAMENTAS */}
        <Text style={styles.section}>Ferramentas</Text>

        <TouchableOpacity onPress={() => navigate('calculadora-corrida')}>
          <Text style={styles.item}>Calcular corrida</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigate('calculadora-combustivel')}>
          <Text style={styles.item}>Calcular combustível</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigate('calculadora-depreciacao')}>
          <Text style={styles.item}>Depreciação</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigate('calculadora-custos')}>
          <Text style={styles.item}>Gastos anuais</Text>
        </TouchableOpacity>

        {/*  FECHAR */}
        <TouchableOpacity onPress={onClose}>
          <Text style={styles.close}>Fechar</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: '#00000088',
    zIndex: 999,
  },
  menu: {
    width: 260,
    height: '100%',
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  section: {
    marginTop: 15,
    marginBottom: 5,
    fontWeight: 'bold',
    color: '#666',
  },
  item: {
    paddingVertical: 10,
    fontSize: 16,
  },
  close: {
    marginTop: 20,
    color: 'red',
    fontWeight: 'bold',
  },
});