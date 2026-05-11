import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, Platform } from 'react-native';

// Contexto y Pantallas
import { AppProvider, useApp } from './context/AppContext';
import LoginScreen         from './screens/LoginScreen';
import RegisterScreen      from './screens/RegisterScreen';
import HomeScreen          from './screens/HomeScreen';
import ServicesScreen      from './screens/ServicesScreen';
import ServiceDetailScreen from './screens/ServiceDetailScreen';
import ProfileScreen       from './screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab   = createBottomTabNavigator();

// --- Componentes Auxiliares ---

const TabIcon = ({ label, focused, color }) => (
  <View style={styles.tabIconContainer}>
    <Text style={{ fontSize: 22, color: focused ? color : '#94a3b8' }}>{label}</Text>
    {focused && <View style={[styles.activeDot, { backgroundColor: color }]} />}
  </View>
);

// --- Navegación Inferior (Tabs) ---

function MainTabs() {
  const { darkMode } = useApp();
  const accentColor = '#3b82f6';

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: [
          styles.tabBar,
          { 
            backgroundColor: darkMode ? '#1e293b' : '#ffffff',
            borderTopColor: 'transparent',
          }
        ],
        tabBarActiveTintColor: accentColor,
        tabBarInactiveTintColor: '#94a3b8',
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ tabBarIcon: (p) => <TabIcon label="🏠" {...p} /> }} 
      />
      <Tab.Screen 
        name="Services" 
        component={ServicesScreen}
        options={{ tabBarIcon: (p) => <TabIcon label="🔧" {...p} /> }} 
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ tabBarIcon: (p) => <TabIcon label="👤" {...p} /> }} 
      />
    </Tab.Navigator>
  );
}

// --- Envoltorio de Navegación (Lógica de Temas) ---

function NavigationWrapper() {
  const { darkMode } = useApp();

  return (
    <NavigationContainer theme={darkMode ? DarkTheme : DefaultTheme}>
      <Stack.Navigator 
        initialRouteName="Login" 
        screenOptions={{ 
          headerShown: false,
          animation: 'slide_from_right', 
          orientation: 'portrait',
          contentStyle: {
            backgroundColor: darkMode ? '#0f172a' : '#f8fafc',
          }
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen 
          name="Register" 
          component={RegisterScreen} 
          options={{ animation: 'fade' }} 
        />
        
        <Stack.Screen 
          name="Main" 
          component={MainTabs} 
          options={{ animation: 'fade_from_bottom' }} 
        />

        <Stack.Screen
          name="ServiceDetail"
          component={ServiceDetailScreen}
          options={{ 
            headerShown: true, 
            title: 'Detalle del Servicio', 
            animation: Platform.OS === 'android' ? 'slide_from_bottom' : 'default',
            headerStyle: { 
              backgroundColor: darkMode ? '#0f172a' : '#f8fafc' 
            },
            headerTintColor: darkMode ? '#f8fafc' : '#1e293b',
            headerShadowVisible: false,
            headerTitleStyle: {
              fontWeight: '800',
              fontSize: 18,
            },
            headerBackTitleVisible: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --- COMPONENTE PRINCIPAL (EL QUE FALTABA EXPORTAR) ---

export default function App() {
  return (
    <AppProvider>
      <NavigationWrapper />
    </AppProvider>
  );
}

// --- Estilos ---

const styles = StyleSheet.create({
  tabIconContainer: {
    alignItems: 'center', 
    justifyContent: 'center', 
    top: Platform.OS === 'ios' ? 10 : 0 
  },
  tabBar: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 25 : 15,
    left: 20,
    right: 20,
    elevation: 4,
    borderRadius: 25,
    height: 65,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    paddingBottom: Platform.OS === 'ios' ? 20 : 0,
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 4,
  }
});