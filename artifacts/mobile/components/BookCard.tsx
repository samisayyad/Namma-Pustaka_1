import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

import { useColors } from '@/hooks/useColors';
import type { Book } from '@/contexts/AppContext';

interface BookCardProps {
  book: Book;
  width?: number;
}

export function BookCard({ book, width = 140 }: BookCardProps) {
  const colors = useColors();
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, { toValue: 0.95, useNativeDriver: true, speed: 20 }).start();
  };
  const onPressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20 }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale }], width }}>
      <Pressable
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onPress={() => router.push({ pathname: '/book/[id]', params: { id: book.id } })}
        style={styles.container}
      >
        <LinearGradient
          colors={book.gradient}
          style={styles.cover}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.coverContent}>
            <Text style={styles.coverTitle} numberOfLines={3}>{book.title}</Text>
            <View style={styles.pagesTag}>
              <Text style={styles.pagesText}>{book.pages}p</Text>
            </View>
          </View>
          {!book.available && (
            <View style={styles.unavailableBadge}>
              <Text style={styles.unavailableText}>Out</Text>
            </View>
          )}
        </LinearGradient>
        <View style={[styles.info, { backgroundColor: colors.surface }]}>
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>{book.title}</Text>
          <Text style={[styles.author, { color: colors.mutedForeground }]} numberOfLines={1}>{book.author}</Text>
          <View style={styles.ratingRow}>
            <Feather name="star" size={11} color="#F59E0B" />
            <Text style={[styles.rating, { color: colors.mutedForeground }]}>{book.rating}</Text>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { borderRadius: 14, overflow: 'hidden' },
  cover: { height: 180, padding: 12, justifyContent: 'space-between' },
  coverContent: { flex: 1, justifyContent: 'flex-end' },
  coverTitle: { color: 'rgba(255,255,255,0.9)', fontSize: 12, fontWeight: '700', lineHeight: 16 },
  pagesTag: { alignSelf: 'flex-start', backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2, marginTop: 6 },
  pagesText: { color: 'white', fontSize: 10 },
  unavailableBadge: { position: 'absolute', top: 8, right: 8, backgroundColor: 'rgba(239,68,68,0.9)', borderRadius: 8, paddingHorizontal: 6, paddingVertical: 2 },
  unavailableText: { color: 'white', fontSize: 10, fontWeight: '600' },
  info: { padding: 10 },
  title: { fontSize: 13, fontWeight: '600', marginBottom: 2 },
  author: { fontSize: 11, marginBottom: 4 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  rating: { fontSize: 11 },
});
