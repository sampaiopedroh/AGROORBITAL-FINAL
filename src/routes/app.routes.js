import React from 'react';
import { Platform } from 'react-native'; 
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';

import FazendaList from '../screens/FazendaList';
import Previsao from '../screens/Previsao';
import Dashboard from '../screens/Dashboard';
import FazendaForm from '../screens/FazendaForm';

const AppTab = createBottomTabNavigator();
const AppStack = createStackNavigator();

const FazendaStack = () => (
  <AppStack.Navigator screenOptions={{ headerShown: false }}>
    <AppStack.Screen name="FazendaList" component={FazendaList} />
    <AppStack.Screen name="Dashboard" component={Dashboard} />
    <AppStack.Screen name="FazendaForm" component={FazendaForm} />
  </AppStack.Navigator>
);

const AppRoutes = () => (
  <AppTab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarStyle: { 
        backgroundColor: theme.colors.card, 
        borderTopWidth: 0, 
        height: Platform.OS === 'ios' ? 90 : 70, // Altura maior para comportar o safe area
        paddingBottom: Platform.OS === 'ios' ? 30 : 12, // Espaço extra embaixo
        paddingTop: 10
      },
      tabBarActiveTintColor: theme.colors.primary,
      tabBarInactiveTintColor: theme.colors.gray,
      tabBarIcon: ({ color, size }) => {
        let iconName = route.name === 'Fazendas' ? 'business' : 'cloudy-night';
        return <Ionicons name={iconName} size={size} color={color} />;
      },
    })}
  >
    <AppTab.Screen name="Fazendas" component={FazendaStack} />
    <AppTab.Screen name="Previsao" component={Previsao} options={{ title: 'Clima Orbital' }} />
  </AppTab.Navigator>
);

export default AppRoutes;