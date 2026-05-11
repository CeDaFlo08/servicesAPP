import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import { AppProvider } from './context/AppContext';
import LoginScreen         from './screens/LoginScreen';
import RegisterScreen      from './screens/RegisterScreen';
import HomeScreen          from './screens/HomeScreen';
import ServicesScreen      from './screens/ServicesScreen';
import ServiceDetailScreen from './screens/ServiceDetailScreen';
import ProfileScreen       from './screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab   = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#2563EB', headerShown: false }}>
      <Tab.Screen name="Home"     component={HomeScreen}
        options={{ title: 'Inicio',    tabBarIcon: () => <Text>🏠</Text> }} />
      <Tab.Screen name="Services" component={ServicesScreen}
        options={{ title: 'Servicios', tabBarIcon: () => <Text>🔧</Text> }} />
      <Tab.Screen name="Profile"  component={ProfileScreen}
        options={{ title: 'Perfil',    tabBarIcon: () => <Text>👤</Text> }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login"    component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="Main"     component={MainTabs} />
          <Stack.Screen
            name="ServiceDetail"
            component={ServiceDetailScreen}
            options={{ headerShown: true, title: 'Detalle del servicio', headerBackTitle: 'Volver' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}