import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import Header from '../components/Header';
import { SafeAreaView } from 'react-native-safe-area-context';

const Previsao = ({ navigation }) => {
  const dados = [
    { dia: 'HOJE', t: '28°C', desc: 'CÉU LIMPO', icon: 'sunny' },
    { dia: 'TER', t: '26°C', desc: 'NUBLADO', icon: 'cloud' },
    { dia: 'QUA', t: '22°C', desc: 'CHUVA', icon: 'rainy' },
    { dia: 'QUI', t: '24°C', desc: 'TEMPESTADE', icon: 'thunderstorm' },
  ];

  return (
    <View style={styles.container}>
      <Header title="Clima Orbital" navigation={navigation} />
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.mainInfo}>
          <Text style={styles.satName}>FONTE: SATÉLITE GOES-16</Text>
          <Ionicons name="sunny" size={80} color="#FFD700" />
          <Text style={styles.tempPrincipal}>28°C</Text>
          <Text style={styles.statusPrincipal}>CONDIÇÕES IDEAIS PARA COLHEITA</Text>
        </View>

        <Text style={styles.sectionTitle}>PROJEÇÃO DE 72 HORAS</Text>

        {dados.map((item, i) => (
          <View key={i} style={styles.forecastCard}>
            <Text style={styles.diaText}>{item.dia}</Text>
            <Ionicons name={item.icon} size={24} color={theme.colors.secondary} />
            <Text style={styles.descText}>{item.desc}</Text>
            <Text style={styles.tempText}>{item.t}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: 25 },
  mainInfo: { alignItems: 'center', backgroundColor: theme.colors.card, padding: 30, borderRadius: 20, marginBottom: 30, borderWidth: 1, borderColor: '#1A1F38' },
  satName: { color: theme.colors.gray, fontSize: 10, letterSpacing: 2, marginBottom: 20 },
  tempPrincipal: { color: '#FFF', fontSize: 60, fontWeight: 'bold' },
  statusPrincipal: { color: theme.colors.primary, fontSize: 12, fontWeight: 'bold', marginTop: 10 },
  sectionTitle: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginBottom: 20, letterSpacing: 1 },
  forecastCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.card, padding: 20, borderRadius: 15, marginBottom: 10, justifyContent: 'space-between' },
  diaText: { color: '#FFF', width: 50, fontWeight: 'bold' },
  descText: { color: theme.colors.gray, flex: 1, marginLeft: 20, fontSize: 12 },
  tempText: { color: theme.colors.primary, fontWeight: 'bold' }
});

export default Previsao;