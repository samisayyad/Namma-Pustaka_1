import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { StatCard } from '@/components/StatCard';
import { useApp } from '@/contexts/AppContext';
import { useColors } from '@/hooks/useColors';

const TRANSACTIONS = [
  { id: '1', student: 'Priya Sharma', book: 'Wings of Fire', action: 'borrowed', date: '2026-05-12', overdue: false },
  { id: '2', student: 'Rahul Kumar', book: 'Swami and Friends', action: 'returned', date: '2026-05-11', overdue: false },
  { id: '3', student: 'Kiran Patil', book: 'Kota Factory', action: 'borrowed', date: '2026-05-08', overdue: true },
  { id: '4', student: 'Ananya Gowda', book: 'Panchatantra', action: 'borrowed', date: '2026-05-10', overdue: false },
  { id: '5', student: 'Meera Nair', book: 'Malgudi Days', action: 'returned', date: '2026-05-13', overdue: false },
];

export default function TeacherDashboardScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { books } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'books' | 'students'>('overview');

  const availableCount = books.filter(b => b.available).length;
  const borrowedCount = books.filter(b => !b.available).length;
  const overdueCount = TRANSACTIONS.filter(t => t.overdue).length;

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0D0B26' : colors.background }]}>
      {isDark && <LinearGradient colors={['#1E1A3F', '#0D0B26']} style={StyleSheet.absoluteFill} pointerEvents="none" />}

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Header */}
        <LinearGradient colors={['#EC4899', '#8B5CF6']} style={[styles.header, { paddingTop: insets.top + 12 }]}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Feather name="arrow-left" size={20} color="white" />
          </Pressable>
          <View>
            <Text style={styles.headerTitle}>Teacher Dashboard</Text>
            <Text style={styles.headerSub}>Govt. High School, Mysuru</Text>
          </View>
          <Pressable onPress={() => router.push('/analytics')} style={styles.analyticsBtn}>
            <Feather name="bar-chart-2" size={20} color="white" />
          </Pressable>
        </LinearGradient>

        {/* Stats */}
        <View style={styles.statsRow}>
          <StatCard label="Available" value={availableCount} icon="check-circle" gradient={['#10B981', '#059669']} />
          <StatCard label="Borrowed" value={borrowedCount} icon="book-open" gradient={['#6366F1', '#8B5CF6']} />
          <StatCard label="Overdue" value={overdueCount} icon="alert-circle" gradient={['#EF4444', '#DC2626']} />
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          {(['overview', 'books', 'students'] as const).map(tab => (
            <Pressable
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[styles.tab, { borderBottomColor: activeTab === tab ? colors.primary : 'transparent', borderBottomWidth: 2 }]}
            >
              <Text style={[styles.tabText, { color: activeTab === tab ? colors.primary : colors.mutedForeground }]}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </Pressable>
          ))}
        </View>

        {activeTab === 'overview' && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Transactions</Text>
            <View style={styles.transactionList}>
              {TRANSACTIONS.map(t => (
                <View key={t.id} style={[styles.transactionRow, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}>
                  <LinearGradient
                    colors={t.action === 'borrowed' ? ['#6366F1', '#8B5CF6'] : ['#10B981', '#059669']}
                    style={styles.transactionIcon}
                  >
                    <Feather name={t.action === 'borrowed' ? 'book-open' : 'rotate-ccw'} size={14} color="white" />
                  </LinearGradient>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.transactionStudent, { color: colors.text }]}>{t.student}</Text>
                    <Text style={[styles.transactionBook, { color: colors.mutedForeground }]}>{t.book}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end', gap: 4 }}>
                    <Text style={[styles.transactionDate, { color: colors.mutedForeground }]}>{t.date}</Text>
                    {t.overdue && (
                      <View style={styles.overdueBadge}>
                        <Text style={styles.overdueText}>OVERDUE</Text>
                      </View>
                    )}
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {activeTab === 'books' && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Book Inventory</Text>
            <View style={styles.transactionList}>
              {books.map(book => (
                <View key={book.id} style={[styles.transactionRow, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}>
                  <LinearGradient colors={book.gradient} style={[styles.transactionIcon, { width: 44, height: 44, borderRadius: 10 }]}>
                    <Text style={{ color: 'white', fontWeight: '800' }}>{book.title.charAt(0)}</Text>
                  </LinearGradient>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.transactionStudent, { color: colors.text }]} numberOfLines={1}>{book.title}</Text>
                    <Text style={[styles.transactionBook, { color: colors.mutedForeground }]}>{book.author} • {book.totalBorrows} borrows</Text>
                  </View>
                  <View style={[styles.availBadge, { backgroundColor: book.available ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)' }]}>
                    <Text style={{ color: book.available ? '#10B981' : '#EF4444', fontSize: 11, fontWeight: '600' }}>
                      {book.available ? 'In' : 'Out'}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {activeTab === 'students' && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Active Students</Text>
            {['Priya Sharma', 'Rahul Kumar', 'Ananya Gowda', 'Kiran Patil', 'Deepa Rao'].map((name, i) => (
              <View key={name} style={[styles.studentRow, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}>
                <LinearGradient colors={['#6366F1', '#8B5CF6']} style={styles.studentAvatar}>
                  <Text style={{ color: 'white', fontWeight: '800' }}>{name.charAt(0)}</Text>
                </LinearGradient>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.studentName, { color: colors.text }]}>{name}</Text>
                  <Text style={[styles.studentGrade, { color: colors.mutedForeground }]}>Grade {6 + (i % 5)}</Text>
                </View>
                <Text style={[styles.studentBooks, { color: colors.primary }]}>{24 - i * 3} books</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 20, flexDirection: 'row', alignItems: 'center', gap: 12 },
  backBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: '800' },
  headerSub: { color: 'rgba(255,255,255,0.7)', fontSize: 13, marginTop: 2 },
  analyticsBtn: { marginLeft: 'auto', width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  statsRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, marginVertical: 16 },
  tabs: { flexDirection: 'row', paddingHorizontal: 16, marginBottom: 8 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 12 },
  tabText: { fontSize: 14, fontWeight: '600' },
  section: { paddingHorizontal: 16, marginBottom: 24 },
  sectionTitle: { fontSize: 17, fontWeight: '700', marginBottom: 12 },
  transactionList: { gap: 8 },
  transactionRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 12, padding: 12, gap: 12 },
  transactionIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  transactionStudent: { fontSize: 14, fontWeight: '600' },
  transactionBook: { fontSize: 12, marginTop: 2 },
  transactionDate: { fontSize: 12 },
  overdueBadge: { backgroundColor: 'rgba(239,68,68,0.15)', borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  overdueText: { color: '#EF4444', fontSize: 10, fontWeight: '700' },
  availBadge: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  studentRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 12, padding: 12, gap: 12, marginBottom: 8 },
  studentAvatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  studentName: { fontSize: 14, fontWeight: '600' },
  studentGrade: { fontSize: 12, marginTop: 2 },
  studentBooks: { fontSize: 14, fontWeight: '700' },
});
