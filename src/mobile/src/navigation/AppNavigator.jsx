import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { THEME } from '../constants/theme';
import { useAuth } from '../auth/useAuth';
import MinhasHospedagensScreen from '../screens/MinhasHospedagensScreen';
import HospedagemFormScreen from '../screens/HospedagemFormScreen';
import LoginScreen from '../screens/LoginScreen';
import CadastroScreen from '../screens/CadastroScreen';
import ContaScreen from '../screens/Conta/ContaScreen';
import HomeScreen from "../screens/HomeScreen";
import HospedagemDetalhesScreen from "../screens/Hospedagem/HospedagemDetalhesScreen";
import {Ionicons} from "@expo/vector-icons";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const AuthStackNav = createNativeStackNavigator();


const PlaceholderScreen = ({ icone, titulo, descricao }) => (
  <View style={styles.placeholderContainer}>
    <Text style={styles.placeholderIcone}>{icone}</Text>
    <Text style={styles.placeholderTitulo}>{titulo}</Text>
    <Text style={styles.placeholderDescricao}>{descricao}</Text>
  </View>
);

const ExplorarStack= () => (
  <Stack.Navigator screenOptions={{ headerShown: false, contentStyle: { backgroundColor: THEME.colors.background } }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen
          name="HospedagemDetalhes"
          component={HospedagemDetalhesScreen}
          initialParams={{
              periodoSelecionado: {
                  checkIn: '',
                  checkOut: '',
                  capacidadeHospedes: '1'
              }
          }}
          options={({ route  }) => ({
              headerShown: true,
              title: route.params?.tituloHospedagem || 'Detalhes de hospedagem',
              headerStyle: { backgroundColor: THEME.colors.surface },
              headerTintColor: THEME.colors.textMain,
              headerTitleStyle: {
                  ...THEME.typography.subtitle,
                  color: THEME.colors.textMain,
              },
              headerShadowVisible: false,
              headerBackTitleVisible: false,
          })}
      />
  </Stack.Navigator>
);

const ReservasScreen = () => (
  <PlaceholderScreen
    icone="📅"
    titulo="Minhas Reservas"
    descricao="Histórico e acompanhamento de estadias."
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

const TabIcon = ({ nomeAtivo, nomeInativo , focused, color }) => (
  <Ionicons
    name={focused ? nomeAtivo : nomeInativo}
    style={22}
    color={color}
  />
);

const AuthStack = () => (
  <AuthStackNav.Navigator screenOptions={{ headerShown: false }}>
    <AuthStackNav.Screen name="Login" component={LoginScreen} />
    <AuthStackNav.Screen name="Cadastro" component={CadastroScreen} />
  </AuthStackNav.Navigator>
);

const AppTabs = ({ autenticado, usuario  }) => {
    const ehProprietario = usuario?.perfil === 'PROPRIETARIO'
    const ehHospede = usuario?.perfil === 'HOSPEDE'
    return (
        <Tab.Navigator
            initialRouteName="Explorar"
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
                component={ExplorarStack}
                options={{
                    tabBarLabel: 'Explorar',
                    tabBarIcon: ({ focused, color }) => (<TabIcon nomeAtivo="home" nomeInativo="home-outline" focused={focused} color={color} />),
                }}
            />
            {autenticado ? (
                <>
                    {ehHospede && (
                        <Tab.Screen
                            name="Reservas"
                            component={ReservasScreen}
                            options={{
                                tabBarLabel: 'Reservas',
                                tabBarIcon: ({ focused, color }) => (<TabIcon nomeAtivo="calendar" nomeInativo="calendar-outline" focused={focused} color={color} />),
                            }}
                        />
                    )}

                    {ehProprietario && (
                        <Tab.Screen
                            name="Anuncios"
                            component={AnunciosStack}
                            options={{
                                tabBarLabel: 'Anúncios',
                                tabBarIcon: ({ focused, color }) => (<TabIcon nomeAtivo="business" nomeInativo="business-outline" focused={focused} color={color} />),
                            }}
                        />
                    )}

                    <Tab.Screen
                        name="Perfil"
                        component={ContaScreen}
                        options={{
                            tabBarLabel: 'Perfil',
                            tabBarIcon: ({ focused, color }) => <TabIcon nomeAtivo="person" nomeInativo="person-outline" focused={focused} color={color} />,
                        }}
                    />
                </>
            ) : (
                <Tab.Screen
                    name="Entrar"
                    component={AuthStack}
                    options={{
                        tabBarLabel: 'Entrar',
                        tabBarIcon: ({ focused, color }) => <TabIcon nomeAtivo="log-in" nomeInativo="log-in-outline" focused={focused} color={color}/>
                    }}
                />
            )}
        </Tab.Navigator>
    )
}


export const AppNavigator = () => {
  const { autenticado, usuario, carregando } = useAuth();

  if (carregando) {
    return (
      <View style={styles.splashContainer} testID="splash-sessao">
        <ActivityIndicator color={THEME.colors.primary} size="large" />
        <Text style={styles.splashTexto}>Restaurando sessão…</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
        <AppTabs autenticado={autenticado} usuario={usuario} />
    </NavigationContainer>
  );
};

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
  splashContainer: {
    flex: 1,
    backgroundColor: THEME.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  splashTexto: {
    fontSize: 14,
    color: THEME.colors.textMuted,
  },
});

export default AppNavigator;
