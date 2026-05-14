import React, { useState, useMemo } from 'react';
import { FlatList, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BookCard } from '@/components/BookCard';
import { CategoryChip } from '@/components/CategoryChip';
import { SearchBar } from '@/components/SearchBar';
import { useApp } from '@/contexts/AppContext';
import { useColors } from '@/hooks/useColors';

const CATEGORIES = ['All', 'Fiction', 'Biography', 'History', 'Children', 'Kannada', 'Academic'];

export default function CatalogScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { books } = useApp();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = useMemo(() => {
    return books.filter(b => {
      const matchSearch = !search || b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase());
      const matchCat = selectedCategory === 'All' || b.category === selectedCategory;
      return matchSearch && matchCat;
    });
  }, [books, search, selectedCategory]);

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0D0B26' : colors.background }]}>
      {isDark && (
        <LinearGradient colors={['#1E1A3F', '#0D0B26']} style={StyleSheet.absoluteFill} pointerEvents="none" />
      )}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={[styles.list, { paddingTop: insets.top + 100, paddingBottom: 100 }]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>No books found</Text>
          </View>
        }
        ListHeaderComponent={null}
        renderItem={({ item }) => <BookCard book={item} width={undefined} />}
      />
      <View style={[styles.topBar, { paddingTop: insets.top + 8, backgroundColor: isDark ? 'rgba(13,11,38,0.95)' : colors.background }]}>
        <Text style={[styles.pageTitle, { color: colors.text }]}>Book Catalog</Text>
        <View style={styles.searchWrap}>
          <SearchBar value={search} onChangeText={setSearch} />
        </View>
        <FlatList
          horizontal
          data={CATEGORIES}
          keyExtractor={c => c}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chips}
          renderItem={({ item }) => (
            <CategoryChip label={item} selected={selectedCategory === item} onPress={() => setSelectedCategory(item)} />
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: { position: 'absolute', top: 0, left: 0, right: 0, paddingHorizontal: 16, paddingBottom: 10, zIndex: 10 },
  pageTitle: { fontSize: 22, fontWeight: '800', marginBottom: 10, letterSpacing: -0.3 },
  searchWrap: { marginBottom: 10 },
  chips: { gap: 8, paddingBottom: 4 },
  list: { paddingHorizontal: 16, gap: 12 },
  row: { gap: 12, justifyContent: 'space-between' },
  empty: { flex: 1, alignItems: 'center', paddingTop: 40 },
  emptyText: { fontSize: 16 },
});
