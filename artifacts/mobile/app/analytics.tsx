import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useApp } from '@/contexts/AppContext';
import { useColors } from '@/hooks/useColors';

const MONTHLY_DATA = [
  { month: 'Jan', borrows: 45 },
  { month: 'Feb', borrows: 62 },
  { month: 'Mar', borrows: 58 },
  { month: 'Apr', borrows: 78 },
  { month: 'May', borrows: 91 },
];

const MAX_BORROWS = 100;

export default function AnalyticsScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { books } = useApp();

  const categoryData = [
    { name: 'Fiction', count: 3, color: '#14B8A6', gradient: ['#14B8A6', '#0D9488'] as const },
    { name: 'Biography', count: 2, color: '#6366F1', gradient: ['#6366F1', '#8B5CF6'] as const },
    { name: 'Children', count: 2, color: '#06B6D4', gradient: ['#06B6D4', '#0891B2'] as const },
    { name: 'History', count: 2, color: '#EC4899', gradient: ['#EC4899', '#BE185D'] as const },
    { name: 'Kannada', count: 1, color: '#8B5CF6', gradient: ['#8B5CF6', '#7C3AED'] as const },
  ];

  const totalBooks = books.length;

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0D0B26' : colors.background }]}>
      {isDark && <LinearGradient colors={['#1E1A3F', '#0D0B26']} style={StyleSheet.absoluteFill} pointerEvents="none" />}

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Header */}
        <LinearGradient colors={['#0EA5E9', '#6366F1']} style={[styles.header, { paddingTop: insets.top + 12 }]}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Feather name="arrow-left" size={20} color="white" />
          </Pressable>
          <Text style={styles.headerTitle}>Library Analytics</Text>
          <View style={{ width: 40 }} />
        </LinearGradient>

        {/* Summary Cards */}
        <View style={styles.summaryGrid}>
          {[
            { label: 'Total Books', value: totalBooks, icon: 'book', gradient: ['#6366F1', '#8B5CF6'] as const },
            { label: 'Active Readers', value: 47, icon: 'users', gradient: ['#14B8A6', '#0D9488'] as const },
            { label: 'This Month', value: 91, icon: 'trending-up', gradient: ['#F59E0B', '#D97706'] as const },
            { label: 'Avg / Student', value: '3.2', icon: 'star', gradient: ['#EC4899', '#BE185D'] as const },
          ].map(item => (
            <LinearGradient key={item.label} colors={item.gradient} style={styles.summaryCard}>
              <Feather name={item.icon as any} size={20} color="rgba(255,255,255,0.8)" />
              <Text style={styles.summaryValue}>{item.value}</Text>
              <Text style={styles.summaryLabel}>{item.label}</Text>
            </LinearGradient>
          ))}
        </View>

        {/* Monthly Chart */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Monthly Borrows</Text>
          <View style={[styles.chartCard, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}>
            <View style={styles.chart}>
              {MONTHLY_DATA.map((d, i) => (
                <View key={d.month} style={styles.barGroup}>
                  <LinearGradient
                    colors={['#6366F1', '#8B5CF6']}
                    style={[styles.bar, { height: (d.borrows / MAX_BORROWS) * 120 }]}
                    start={{ x: 0, y: 1 }}
                    end={{ x: 0, y: 0 }}
                  />
                  <Text style={[styles.barLabel, { color: colors.mutedForeground }]}>{d.month}</Text>
                  <Text style={[styles.barValue, { color: colors.text }]}>{d.borrows}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Category Distribution */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Category Distribution</Text>
          <View style={styles.categoryList}>
            {categoryData.map(cat => (
              <View key={cat.name} style={styles.catRow}>
                <View style={styles.catInfo}>
                  <View style={[styles.catDot, { backgroundColor: cat.color }]} />
                  <Text style={[styles.catName, { color: colors.text }]}>{cat.name}</Text>
                </View>
                <View style={styles.catBarWrap}>
                  <LinearGradient
                    colors={cat.gradient}
                    style={[styles.catBar, { width: `${(cat.count / 5) * 100}%` as any }]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  />
                </View>
                <Text style={[styles.catCount, { color: colors.mutedForeground }]}>{cat.count}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Top Books */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Most Borrowed</Text>
          <View style={styles.topList}>
            {books.sort((a, b) => b.totalBorrows - a.totalBorrows).slice(0, 5).map((book, i) => (
              <View key={book.id} style={[styles.topRow, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}>
                <Text style={[styles.topRank, { color: colors.mutedForeground }]}>#{i + 1}</Text>
                <LinearGradient colors={book.gradient} style={styles.topBookIcon}>
                  <Text style={{ color: 'white', fontWeight: '800', fontSize: 12 }}>{book.title.charAt(0)}</Text>
                </LinearGradient>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.topTitle, { color: colors.text }]} numberOfLines={1}>{book.title}</Text>
                  <Text style={[styles.topAuthor, { color: colors.mutedForeground }]}>{book.author}</Text>
                </View>
                <Text style={[styles.topBorrows, { color: colors.primary }]}>{book.totalBorrows}x</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 20, flexDirection: 'row', alignItems: 'center' },
  backBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, textAlign: 'center', color: 'white', fontSize: 17, fontWeight: '700' },
  summaryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, padding: 16 },
  summaryCard: { width: '47%', borderRadius: 16, padding: 14, gap: 8 },
  summaryValue: { color: 'white', fontSize: 26, fontWeight: '800' },
  summaryLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 12 },
  section: { paddingHorizontal: 16, marginBottom: 24 },
  sectionTitle: { fontSize: 17, fontWeight: '700', marginBottom: 12 },
  chartCard: { borderRadius: 16, padding: 16 },
  chart: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-around', height: 160 },
  barGroup: { alignItems: 'center', gap: 6 },
  bar: { width: 36, borderRadius: 8, minHeight: 8 },
  barLabel: { fontSize: 12 },
  barValue: { fontSize: 12, fontWeight: '600' },
  categoryList: { gap: 14 },
  catRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  catInfo: { flexDirection: 'row', alignItems: 'center', gap: 6, width: 80 },
  catDot: { width: 10, height: 10, borderRadius: 5 },
  catName: { fontSize: 13, fontWeight: '500' },
  catBarWrap: { flex: 1, height: 10, backgroundColor: 'rgba(128,128,128,0.15)', borderRadius: 5, overflow: 'hidden' },
  catBar: { height: '100%', borderRadius: 5 },
  catCount: { fontSize: 13, fontWeight: '600', width: 20, textAlign: 'right' },
  topList: { gap: 8 },
  topRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 12, padding: 12, gap: 10 },
  topRank: { width: 24, fontSize: 13, fontWeight: '600' },
  topBookIcon: { width: 36, height: 36, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  topTitle: { fontSize: 14, fontWeight: '600' },
  topAuthor: { fontSize: 12, marginTop: 2 },
  topBorrows: { fontSize: 15, fontWeight: '700' },
});
