import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { THEME } from '../constants/theme';
import MinhasHospedagensScreen from '../screens/MinhasHospedagensScreen';
import HospedagemFormScreen from '../screens/HospedagemFormScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const PlaceholderScreen = ({ icone, titulo, descricao }) => (
  <View style={styles.placeholderContainer}>
    <Text style={styles.placeholderIcone}>{icone}</Text>
    <Text style={styles.placeholderTitulo}>{titulo}</Text>
    <Text style={styles.placeholderDescricao}>{descricao}</Text>
  </View>
);

const ExplorarScreen = () => (
  <PlaceholderScreen
    icone="🏠"
    titulo="Explorar Acomodações"
    descricao="Busca pública com geolocalização e filtros."
  />
);

const ReservasScreen = () => (
  <PlaceholderScreen
    icone="📅"
    titulo="Minhas Reservas"
    descricao="Histórico e acompanhamento de estadias."
  />
);

const PerfilScreen = () => (
  <PlaceholderScreen
    icone="👤"
    titulo="Meu Perfil"
    descricao="Dados cadastrais, segurança e conta do proprietário."
  />
);

const AnunciosStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="MinhasHospedagens">
      {({ navigation }) => (
        <MinhasHospedagensScreen
          navigation={navigation}
          onNovaHospedagem={() => navigation.navigate('HospedagemForm')}
          onEditarHospedagem={(hospedagem) =>
            navigation.navigate('HospedagemForm', { hospedagem })
          }
        />
      )}
    </Stack.Screen>
    <Stack.Screen name="HospedagemForm">
      {({ navigation, route }) => (
        <HospedagemFormScreen
          hospedagemParaEditar={route.params?.hospedagem || null}
          onVoltar={() => navigation.goBack()}
          onSalvo={() => navigation.goBack()}
        />
      )}
    </Stack.Screen>
  </Stack.Navigator>
);

const TabIcon = ({ icone, focused }) => (
  <Text style={{ fontSize: 18, opacity: focused ? 1 : 0.55 }}>{icone}</Text>
);

export const AppNavigator = () => (
  <NavigationContainer>
    <Tab.Navigator
      initialRouteName="Anuncios"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: THEME.colors.primary,
        tabBarInactiveTintColor: THEME.colors.textMuted,
        tabBarStyle: {
          backgroundColor: THEME.colors.surface,
          borderTopColor: THEME.colors.border,
          height: 64,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
      }}
    >
      <Tab.Screen
        name="Explorar"
        component={ExplorarScreen}
        options={{
          tabBarLabel: 'Explorar',
          tabBarIcon: ({ focused }) => <TabIcon icone="🏠" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Reservas"
        component={ReservasScreen}
        options={{
          tabBarLabel: 'Reservas',
          tabBarIcon: ({ focused }) => <TabIcon icone="📅" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Anuncios"
        component={AnunciosStack}
        options={{
          tabBarLabel: 'Anúncios',
          tabBarIcon: ({ focused }) => <TabIcon icone="🏢" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Perfil"
        component={PerfilScreen}
        options={{
          tabBarLabel: 'Perfil',
          tabBarIcon: ({ focused }) => <TabIcon icone="👤" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  </NavigationContainer>
);

const styles = StyleSheet.create({
  placeholderContainer: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 100,
  },
  placeholderIcone: {
    fontSize: 44,
    marginBottom: 12,
  },
  placeholderTitulo: {
    fontSize: 20,
    fontWeight: '700',
    color: THEME.colors.textMain,
    marginBottom: 6,
  },
  placeholderDescricao: {
    fontSize: 14,
    color: THEME.colors.textMuted,
    textAlign: 'center',
  },
});

export default AppNavigator;
