import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// SE ESTIVER USANDO CELULAR FÍSICO: Troque pelo IP do seu computador
// SE ESTIVER USANDO EMULADOR ANDROID: 10.0.2.2
// SE ESTIVER USANDO EMULADOR IOS: localhost
const LOCAL_IP = '192.168.15.5'; // <--- COLOQUE SEU IP AQUI

const BASE_URL = Platform.OS === 'android' && !__DEV__ 
  ? `http://127.0.0.1:8080/api` 
  : `http://${LOCAL_IP}:8080/api`;

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('@AgroToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;