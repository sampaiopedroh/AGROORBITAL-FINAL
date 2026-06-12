import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import api from '../services/api';
import { theme } from '../styles/theme';
import Header from '../components/Header';
import Loading from '../components/Loading';
import { SafeAreaView } from 'react-native-safe-area-context';

const SignUp = ({ navigation }) => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos do protocolo.');
      return;
    }

    setLoading(true);
    try {
      await api.post('/auth/register', { nome, email, senha });
      Alert.alert('Sucesso', 'Operador registrado. Prossiga para o login.', [{ text: 'OK', onPress: () => navigation.goBack() }]);
    } catch (error) {
      Alert.alert('Erro', 'Falha ao registrar na base de dados.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading message="PROCESSANDO REGISTRO..." />;

  return (
    <View style={styles.container}>
      <Header title="Recrutamento" navigation={navigation} showBack={true} />
      
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.instruction}>INSIRA OS DADOS PARA IDENTIFICAÇÃO EM ÓRBITA</Text>
        
        <Text style={styles.label}>NOME COMPLETO</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholder="Ex: Comandante Silva" placeholderTextColor="#444" />

        <Text style={styles.label}>E-MAIL OPERACIONAL</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

        <Text style={styles.label}>CÓDIGO DE SEGURANÇA</Text>
        <TextInput style={styles.input} value={senha} onChangeText={setSenha} secureTextEntry placeholder="Mínimo 6 caracteres" />

        <TouchableOpacity style={styles.btn} onPress={handleSignUp}>
          <Text style={styles.btnText}>CONFIRMAR INGRESSO</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: 30 },
  instruction: { color: theme.colors.secondary, fontSize: 11, textAlign: 'center', marginBottom: 40, letterSpacing: 1, fontWeight: 'bold' },
  label: { color: theme.colors.gray, fontSize: 10, fontWeight: 'bold', marginBottom: 8 },
  input: { backgroundColor: theme.colors.card, borderRadius: 12, padding: 15, color: '#FFF', marginBottom: 25, borderWidth: 1, borderColor: '#1A1F38' },
  btn: { backgroundColor: theme.colors.primary, padding: 18, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  btnText: { color: theme.colors.background, fontWeight: 'bold', letterSpacing: 2 }
});

export default SignUp;