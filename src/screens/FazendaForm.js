import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TextInput, TouchableOpacity, Text, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import api from '../services/api';
import { theme } from '../styles/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import Loading from '../components/Loading';
import Header from '../components/Header';

const FazendaForm = ({ route, navigation }) => {
  const fazendaId = route.params?.fazendaId;
  const isEditing = !!fazendaId;

  const [nome, setNome] = useState('');
  const [localizacao, setLocalizacao] = useState('');
  const [hectares, setHectares] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (isEditing) loadFazendaData();
  }, []);

  const loadFazendaData = async () => {
    setFetching(true);
    try {
      const response = await api.get(`/fazendas/${fazendaId}`);
      setNome(response.data.nome);
      setLocalizacao(response.data.localizacao);
      setHectares(response.data.hectares.toString());
    } finally { setFetching(false); }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const payload = { nome, localizacao, hectares: parseFloat(hectares) };
      if (isEditing) await api.put(`/fazendas/${fazendaId}`, payload);
      else await api.post('/fazendas', payload);
      navigation.goBack();
    } catch (error) { Alert.alert('Erro', 'Falha ao salvar.'); }
    finally { setLoading(false); }
  };

  if (fetching) return <Loading message="RECUPERANDO DADOS..." />;

  return (
    <View style={styles.container}>
      <Header title={isEditing ? "Ajustar Unidade" : "Nova Unidade"} navigation={navigation} showBack={true} />
      
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{flex: 1}}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.label}>NOME DA OPERAÇÃO</Text>
          <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholderTextColor="#444" />
          
          <Text style={styles.label}>COORDENADAS (GPS)</Text>
          <TextInput style={styles.input} value={localizacao} onChangeText={setLocalizacao} placeholderTextColor="#444" />
          
          <Text style={styles.label}>ÁREA (HECTARES)</Text>
          <TextInput style={styles.input} value={hectares} onChangeText={setHectares} keyboardType="numeric" placeholderTextColor="#444" />

          <TouchableOpacity style={styles.btn} onPress={handleSave}>
            <Text style={styles.btnText}>{isEditing ? "ATUALIZAR" : "REGISTRAR"}</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: 25 },
  label: { color: theme.colors.secondary, fontSize: 10, fontWeight: 'bold', marginBottom: 10, letterSpacing: 1 },
  input: { backgroundColor: theme.colors.card, borderRadius: 12, padding: 15, color: '#FFF', marginBottom: 25, borderWidth: 1, borderColor: '#1A1F38' },
  btn: { backgroundColor: theme.colors.primary, padding: 18, borderRadius: 12, alignItems: 'center' },
  btnText: { color: theme.colors.background, fontWeight: 'bold', letterSpacing: 2 }
});

export default FazendaForm;