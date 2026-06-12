import React, { useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, RefreshControl, Text } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import api from '../services/api';
import { theme } from '../styles/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import Loading from '../components/Loading';
import Header from '../components/Header';
import OrbitalCard from '../components/OrbitalCard';

const FazendaList = ({ navigation }) => {
  const [fazendas, setFazendas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadFazendas();
    }, [])
  );

  const loadFazendas = async () => {
    try {
      const response = await api.get('/fazendas');
      setFazendas(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadFazendas();
  };

  if (loading) {
    return <Loading message="ESCANEANDO UNIDADES TERRESTRES..." />;
  }

  return (
    <View style={styles.container}>
      <Header title="Gestão de Unidades" navigation={navigation} />

      <FlatList
        data={fazendas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <OrbitalCard 
            name={item.nome}
            detail={`${item.hectares} Hectares • GPS: ${item.localizacao}`}
            onPress={() => navigation.navigate('Dashboard', { fazendaId: item.id })}
          />
        )}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.primary} />
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>NENHUMA UNIDADE EM ÓRBITA</Text>
          </View>
        }
      />

      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('FazendaForm')}>
        <Ionicons name="add" size={32} color={theme.colors.background} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  list: { padding: 20, paddingBottom: 100 },
  empty: { flex: 1, alignItems: 'center', marginTop: 100 },
  emptyText: { color: theme.colors.gray, fontWeight: 'bold', letterSpacing: 2, fontSize: 12 },
  fab: {
    position: 'absolute', right: 25, bottom: 30,
    backgroundColor: theme.colors.primary,
    width: 64, height: 64, borderRadius: 32,
    justifyContent: 'center', alignItems: 'center',
    elevation: 5, shadowOpacity: 0.3
  }
});

export default FazendaList;