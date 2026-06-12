import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import Routes from './src/routes';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        {/* translucent={false} impede o app de "vazar" para cima */}
        <StatusBar style="light" backgroundColor="#0B1026" translucent={false} />
        <Routes />
      </AuthProvider>
    </SafeAreaProvider>
  );
}