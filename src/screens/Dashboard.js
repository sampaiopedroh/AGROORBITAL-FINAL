import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, RefreshControl } from 'react-native';
// IMPORTANTE: Use o SafeAreaView desta biblioteca específica
import { SafeAreaView } from 'react-native-safe-area-context'; 
import { Ionicons } from '@expo/vector-icons';
import api from '../services/api';
import { theme } from '../styles/theme';
import Loading from '../components/Loading';
import Header from '../components/Header';

const Dashboard = ({ route, navigation }) => {
  const { fazendaId } = route.params;
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadDashboardData = async () => {
    try {
      const response = await api.get(`/dashboard/${fazendaId}`);
      setData(response.data);
    } catch (error) { console.error(error); } 
    finally { setLoading(false); setRefreshing(false); }
  };

  useEffect(() => {
    loadDashboardData();
    const timer = setInterval(loadDashboardData, 3000);
    return () => clearInterval(timer);
  }, [fazendaId]);

  if (loading) return <Loading message="SINCRONIZANDO TELEMETRIA..." />;

  return (
    // edges={['right', 'left']} diz para o SafeAreaView não se preocupar com o topo/baixo 
    // já que o Header e o ScrollView com padding vão cuidar disso.
    <SafeAreaView style={styles.container} edges={['right', 'left', 'bottom']}>
      <Header title="Centro de Comando" navigation={navigation} showBack={true} />

      <ScrollView 
        // paddingBottom de 100 garante que o último botão apareça acima das Tabs
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => {setRefreshing(true); loadDashboardData();}} tintColor={theme.colors.primary} />}
      >
        <View style={styles.farmHeader}>
          <Text style={styles.farmName}>{data?.nomeFazenda || 'Fazenda'}</Text>
          <Text style={styles.statusBadge}>● LINK SATELITAL ATIVO</Text>
        </View>

        <View style={styles.grid}>
          <View style={styles.miniCard}>
            <Ionicons name="water" size={20} color={theme.colors.primary} />
            <Text style={styles.miniCardValue}>{data?.ultimaUmidadeSolo?.toFixed(0)}%</Text>
            <Text style={styles.miniCardLabel}>SOLO</Text>
          </View>
          
          <View style={styles.miniCard}>
            <Ionicons name="thermometer" size={20} color={theme.colors.secondary} />
            <Text style={styles.miniCardValue}>{data?.ultimaTemperatura?.toFixed(1)}°</Text>
            <Text style={styles.miniCardLabel}>TEMP</Text>
          </View>

          <View style={styles.miniCard}>
            <Ionicons name="cloud-outline" size={20} color="#00D4FF" />
            <Text style={styles.miniCardValue}>{data?.ultimaUmidadeAr?.toFixed(0)}%</Text>
            <Text style={styles.miniCardLabel}>AR</Text>
          </View>
        </View>

        <View style={[styles.mainCard, { borderColor: (data?.indiceNDVI || 0) > 0.6 ? theme.colors.primary : theme.colors.error }]}>
          <View style={styles.mainCardHeader}>
            <Ionicons name="planet" size={20} color={theme.colors.primary} />
            <Text style={styles.mainCardTitle}>ANÁLISE DE BIOSFERA (NDVI)</Text>
          </View>
          <Text style={styles.ndviValue}>{data?.indiceNDVI?.toFixed(2)}</Text>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: `${(data?.indiceNDVI || 0) * 100}%` }]} />
          </View>
          <Text style={styles.satInfo}>Sentinel-2 | Clima: {data?.climaSatelite}</Text>
        </View>

        <View style={styles.actuatorCard}>
          <Ionicons name="flash" size={22} color={data?.bombaAtiva ? theme.colors.primary : theme.colors.gray} />
          <Text style={styles.actuatorText}>BOMBA: {data?.bombaAtiva ? 'EXECUTANDO' : 'STANDBY'}</Text>
        </View>

        <TouchableOpacity style={styles.deleteBtn} onPress={() => Alert.alert("Aviso", "Exclusão solicitada.")}>
           <Ionicons name="trash-outline" size={18} color={theme.colors.error} />
           <Text style={styles.deleteBtnText}>DESATIVAR UNIDADE TERRESTRE</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background 
  },
  scrollContent: { 
    padding: 20, 
    paddingBottom: 120 // <--- Aumentei o espaço no fim para não cortar nas abas
  },
  farmHeader: { marginBottom: 20 },
  farmName: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  statusBadge: { color: theme.colors.primary, fontSize: 9, fontWeight: 'bold', marginTop: 5 },
  grid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  miniCard: { backgroundColor: theme.colors.card, width: '31%', padding: 15, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: '#1A1F38' },
  miniCardValue: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginVertical: 5 },
  miniCardLabel: { color: theme.colors.gray, fontSize: 9, fontWeight: 'bold' },
  mainCard: { backgroundColor: theme.colors.card, padding: 20, borderRadius: 15, borderWidth: 1, marginBottom: 20 },
  mainCardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  mainCardTitle: { color: '#FFF', marginLeft: 10, fontSize: 12, fontWeight: 'bold' },
  ndviValue: { color: theme.colors.primary, fontSize: 40, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  progressBarBg: { height: 4, backgroundColor: '#1A1F38', borderRadius: 2, marginBottom: 10 },
  progressBarFill: { height: 4, backgroundColor: theme.colors.primary, borderRadius: 2 },
  satInfo: { color: theme.colors.gray, fontSize: 9, textAlign: 'center' },
  actuatorCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.card, padding: 15, borderRadius: 12, marginBottom: 20 },
  actuatorText: { color: '#FFF', marginLeft: 15, fontWeight: 'bold', fontSize: 12 },
  deleteBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 15 },
  deleteBtnText: { color: theme.colors.error, marginLeft: 10, fontSize: 11, fontWeight: 'bold' }
});

export default Dashboard;