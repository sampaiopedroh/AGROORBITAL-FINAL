import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';
import { SafeAreaView } from 'react-native-safe-area-context';

const OrbitalCard = ({ name, detail, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
    <View style={styles.iconContainer}>
      <View style={styles.radarEffect}>
        <Ionicons name="hardware-chip-outline" size={22} color={theme.colors.secondary} />
      </View>
    </View>
    
    <View style={styles.info}>
      <Text style={styles.name}>{name.toUpperCase()}</Text>
      <Text style={styles.detail}>{detail}</Text>
    </View>

    <Ionicons name="chevron-forward-outline" size={20} color={theme.colors.primary} />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.secondary,
    // Sombra para Android/iOS
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  iconContainer: {
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 212, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 15,
  },
  name: {
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  detail: {
    color: theme.colors.gray,
    fontSize: 11,
    marginTop: 3,
  },
});

export default OrbitalCard;