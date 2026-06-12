import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStorageData() {
      const storageUser = await AsyncStorage.getItem('@AgroUser');
      const storageToken = await AsyncStorage.getItem('@AgroToken');

      if (storageUser && storageToken) {
        setUser(JSON.parse(storageUser));
      }
      setLoading(false);
    }
    loadStorageData();
  }, []);

  async function login(email, senha) {
    try {
      const response = await api.post('/auth/login', { email, senha });
      const { token } = response.data;

      await AsyncStorage.setItem('@AgroToken', token);
      await AsyncStorage.setItem('@AgroUser', JSON.stringify({ email }));
      
      setUser({ email });
    } catch (error) {
      console.error("Erro no login", error);
      throw error;
    }
  }

  function signOut() {
    AsyncStorage.clear().then(() => {
      setUser(null);
    });
  }

  return (
    <AuthContext.Provider value={{ signed: !!user, user, login, signOut, loading }}>
      {children}
    </AuthContext.Provider>
  );
};