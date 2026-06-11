import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

import LoginScreen      from './screens/LoginScreen';
import HomeScreen       from './screens/HomeScreen';
import FavoritesScreen  from './screens/FavoritesScreen';
import ProfileScreen    from './screens/ProfileScreen';
import ComparatorScreen from './screens/ComparatorScreen';
import DetailScreen     from './screens/DetailScreen';
import RedirectScreen   from './screens/RedirectScreen';

const Stack = createStackNavigator();
const Tab   = createBottomTabNavigator();

const headerOpts = {
  headerStyle: { backgroundColor: '#1a1a2e' },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: 'bold' },
};

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={headerOpts}>
      <Stack.Screen name="HomeMain"   component={HomeScreen}       options={{ headerShown: false }} />
      <Stack.Screen name="Comparator" component={ComparatorScreen} options={{ title: 'Comparar Ofertas' }} />
      <Stack.Screen name="Detail"     component={DetailScreen}     options={{ title: 'Detalhe da Oferta' }} />
      <Stack.Screen name="Redirect"   component={RedirectScreen}   options={{ title: 'Melhor Oferta!' }} />
    </Stack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopColor: '#ebebeb',
          borderTopWidth: 1,
          paddingBottom: 6,
          height: 60,
        },
        tabBarActiveTintColor: '#E63946',
        tabBarInactiveTintColor: '#bbb',
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600', marginTop: -2 },
        tabBarIcon: ({ color }) => {
          const icons = {
            'Início':    'home',
            'Favoritos': 'favorite-border',
            'Perfil':    'person-outline',
          };
          return <MaterialIcons name={icons[route.name]} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Início"    component={HomeStack} />
      <Tab.Screen name="Favoritos" component={FavoritesScreen} />
      <Tab.Screen name="Perfil"    component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login"    component={LoginScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}