import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: keyof typeof Feather.glyphMap;
  gradient: readonly [string, string];
  subtitle?: string;
}

export function StatCard({ label, value, icon, gradient, subtitle }: StatCardProps) {
  return (
    <LinearGradient colors={gradient} style={styles.card} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
      <View style={styles.iconWrap}>
        <Feather name={icon} size={18} color="rgba(255,255,255,0.9)" />
      </View>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 16, padding: 16, flex: 1, minWidth: 100 },
  iconWrap: { width: 36, height: 36, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  value: { color: 'white', fontSize: 24, fontWeight: '700' },
  label: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 },
  subtitle: { color: 'rgba(255,255,255,0.6)', fontSize: 10, marginTop: 2 },
});
