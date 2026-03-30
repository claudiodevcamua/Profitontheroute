import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import IconButton from './IconButton';

type RouteName =
  | 'home'
  | 'ganhos'
  | 'corridas'
  | 'mapa'
  | 'veiculo'
  | 'dicas'
  | 'configuracoes'
  | 'perfil';

type TabItem = {
  name: RouteName;
  icon: React.ComponentProps<typeof IconButton>['iconName'];
};


export default function BottomTabBar() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const tabs = [
    { name: 'home', icon: 'home' },
    { name: 'ganhos', icon: 'attach-money' },
    { name: 'corridas', icon: 'history' },
    { name: 'mapa', icon: 'map' },
    { name: 'veiculo', icon: 'directions-car' },
    { name: 'dicas', icon: 'lightbulb' },
    { name: 'configuracoes', icon: 'settings' },
    { name: 'perfil', icon: 'person' },
  ];

  return (
    <SafeAreaView
      edges={['bottom']}
      style={[styles.safeArea, { paddingBottom: insets.bottom }]}
    >
      <View style={styles.container}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
          snapToInterval={70} 
          decelerationRate="fast"
        >
          {tabs.map((tab) => (
            <IconButton
              key={tab.name}
              iconName={tab.icon}
              onPress={() => router.replace(`/${tab.name}`)}
            />
          ))}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 100,
    backgroundColor: '#fff',
  },
  container: {
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: '#ccc',
    elevation: 10,
  },
  scrollContainer: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    gap: 60,
  },
});