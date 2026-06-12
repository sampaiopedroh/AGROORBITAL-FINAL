import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';
import { theme } from '../styles/theme';
import Loading from '../components/Loading';
import { SafeAreaView } from 'react-native-safe-area-context';

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const { login } = useContext(AuthContext);

  const handleLogin = async () => {
    if (!email || !senha) {
      Alert.alert('Erro', 'Informe as credenciais do operador.');
      return;
    }

    setIsAuthenticating(true);
    try {
      await login(email, senha);
    } catch (error) {
      Alert.alert('Falha', 'Base terrestre inacessível ou credenciais inválidas.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  if (isAuthenticating) return <Loading message="AUTENTICANDO COM A BASE..." />;

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.inner}>
        <View style={styles.logoContainer}>
          <View style={styles.radarCircle}>
            <Ionicons name="rocket-sharp" size={50} color={theme.colors.primary} />
          </View>
          <Text style={styles.brandName}>AGRO<Text style={{color: theme.colors.secondary}}>ORBITAL</Text></Text>
          <Text style={styles.tagline}>CENTRAL DE INTELIGÊNCIA TERRESTRE</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>IDENTIFICADOR (E-MAIL)</Text>
          <TextInput 
            style={styles.input}
            placeholder="operador@base.com"
            placeholderTextColor="#444"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />

          <Text style={styles.label}>CHAVE DE ACESSO</Text>
          <TextInput 
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor="#444"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>INICIAR SESSÃO</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate('SignUp')} style={styles.signUpLink}>
            <Text style={styles.signUpText}>SOLICITAR RECRUTAMENTO (NOVA CONTA)</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  inner: { flex: 1, padding: 30, justifyContent: 'center', alignItems: 'center' },
  logoContainer: { alignItems: 'center', marginBottom: 50 },
  radarCircle: { width: 100, height: 100, borderRadius: 50, borderWidth: 1, borderColor: theme.colors.primary, justifyContent: 'center', alignItems: 'center', marginBottom: 20, borderStyle: 'dashed' },
  brandName: { color: theme.colors.text, fontSize: 32, fontWeight: '900', letterSpacing: 4 },
  tagline: { color: theme.colors.secondary, fontSize: 9, fontWeight: 'bold', marginTop: 5 },
  form: { width: '100%' },
  label: { color: theme.colors.gray, fontSize: 10, fontWeight: 'bold', marginBottom: 8, letterSpacing: 1 },
  input: { backgroundColor: theme.colors.card, borderRadius: 12, padding: 15, color: '#FFF', marginBottom: 20, borderWidth: 1, borderColor: '#1A1F38' },
  loginButton: { backgroundColor: theme.colors.primary, borderRadius: 12, padding: 18, alignItems: 'center', marginTop: 10 },
  loginButtonText: { color: theme.colors.background, fontWeight: 'bold', letterSpacing: 2 },
  signUpLink: { marginTop: 30, alignItems: 'center' },
  signUpText: { color: theme.colors.secondary, fontSize: 11, fontWeight: 'bold' }
});

export default Login;