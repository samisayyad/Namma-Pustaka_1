import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { useColors } from '@/hooks/useColors';

interface CategoryChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

const CATEGORY_GRADIENTS: Record<string, readonly [string, string]> = {
  'All': ['#6366F1', '#8B5CF6'],
  'Fiction': ['#14B8A6', '#0D9488'],
  'Biography': ['#F59E0B', '#D97706'],
  'History': ['#EC4899', '#BE185D'],
  'Children': ['#06B6D4', '#0891B2'],
  'Kannada': ['#8B5CF6', '#7C3AED'],
  'Academic': ['#10B981', '#059669'],
  'Science': ['#0EA5E9', '#0284C7'],
};

export function CategoryChip({ label, selected, onPress }: CategoryChipProps) {
  const colors = useColors();
  const gradient = CATEGORY_GRADIENTS[label] ?? ['#6366F1', '#8B5CF6'];

  if (selected) {
    return (
      <Pressable onPress={onPress}>
        <LinearGradient colors={gradient} style={styles.chip} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
          <Text style={styles.selectedText}>{label}</Text>
        </LinearGradient>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, { backgroundColor: colors.muted, borderColor: colors.border, borderWidth: 1 }]}
    >
      <Text style={[styles.text, { color: colors.mutedForeground }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8 },
  text: { fontSize: 13, fontWeight: '500' },
  selectedText: { fontSize: 13, fontWeight: '600', color: 'white' },
});
