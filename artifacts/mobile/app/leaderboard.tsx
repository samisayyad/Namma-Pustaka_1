import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useColors } from '@/hooks/useColors';
import { useApp } from '@/contexts/AppContext';

const LEADERBOARD = [
  { rank: 1, name: 'Priya Sharma', booksRead: 24, streak: 45, school: '8th Grade', points: 2400, avatar: 'P' },
  { rank: 2, name: 'Rahul Kumar', booksRead: 21, streak: 30, school: '9th Grade', points: 2100, avatar: 'R' },
  { rank: 3, name: 'Ananya Gowda', booksRead: 19, streak: 28, school: '7th Grade', points: 1900, avatar: 'A' },
  { rank: 4, name: 'Kiran Patil', booksRead: 17, streak: 22, school: '8th Grade', points: 1700, avatar: 'K' },
  { rank: 5, name: 'Deepa Rao', booksRead: 15, streak: 18, school: '10th Grade', points: 1500, avatar: 'D' },
  { rank: 6, name: 'Suresh M.', booksRead: 14, streak: 15, school: '6th Grade', points: 1400, avatar: 'S' },
  { rank: 7, name: 'Meera Nair', booksRead: 12, streak: 14, school: '9th Grade', points: 1200, avatar: 'M' },
  { rank: 8, name: 'Arjun Singh', booksRead: 11, streak: 12, school: '7th Grade', points: 1100, avatar: 'A' },
  { rank: 9, name: 'Kavya H.', booksRead: 10, streak: 10, school: '8th Grade', points: 1000, avatar: 'K' },
  { rank: 10, name: 'Vikram S.', booksRead: 9, streak: 8, school: '10th Grade', points: 900, avatar: 'V' },
];

const PERIODS = ['Weekly', 'Monthly', 'All Time'];

const PODIUM_GRADIENTS = [
  ['#F59E0B', '#D97706'] as const,
  ['#94A3B8', '#64748B'] as const,
  ['#CD7F32', '#A0522D'] as const,
];

export default function LeaderboardScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { currentUser } = useApp();
  const [period, setPeriod] = useState('Monthly');

  const top3 = LEADERBOARD.slice(0, 3);
  const rest = LEADERBOARD.slice(3);

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0D0B26' : colors.background }]}>
      {isDark && <LinearGradient colors={['#1E1A3F', '#0D0B26']} style={StyleSheet.absoluteFill} pointerEvents="none" />}

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        {/* Header */}
        <LinearGradient colors={['#6366F1', '#8B5CF6']} style={[styles.header, { paddingTop: insets.top + 12 }]}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Feather name="arrow-left" size={20} color="white" />
          </Pressable>
          <Text style={styles.headerTitle}>Reading Leaderboard</Text>
          <View style={{ width: 40 }} />
        </LinearGradient>

        {/* Period Filter */}
        <View style={styles.periodRow}>
          {PERIODS.map(p => (
            <Pressable
              key={p}
              onPress={() => setPeriod(p)}
              style={[
                styles.periodBtn,
                { backgroundColor: period === p ? colors.primary : colors.muted, borderColor: period === p ? colors.primary : colors.border, borderWidth: 1 },
              ]}
            >
              <Text style={[styles.periodText, { color: period === p ? 'white' : colors.mutedForeground }]}>{p}</Text>
            </Pressable>
          ))}
        </View>

        {/* Podium */}
        <View style={styles.podium}>
          {/* 2nd place */}
          <View style={[styles.podiumCol, { marginTop: 32 }]}>
            <LinearGradient colors={PODIUM_GRADIENTS[1]} style={styles.podiumAvatar}>
              <Text style={styles.podiumAvatarText}>{top3[1].avatar}</Text>
            </LinearGradient>
            <Text style={[styles.podiumName, { color: colors.text }]} numberOfLines={1}>{top3[1].name.split(' ')[0]}</Text>
            <Text style={[styles.podiumBooks, { color: colors.mutedForeground }]}>{top3[1].booksRead} books</Text>
            <LinearGradient colors={PODIUM_GRADIENTS[1]} style={[styles.podiumBase, { height: 70 }]}>
              <Text style={styles.podiumRank}>2</Text>
            </LinearGradient>
          </View>

          {/* 1st place */}
          <View style={styles.podiumCol}>
            <View style={styles.crownWrap}>
              <Feather name="award" size={24} color="#F59E0B" />
            </View>
            <LinearGradient colors={PODIUM_GRADIENTS[0]} style={[styles.podiumAvatar, { width: 72, height: 72, borderRadius: 36 }]}>
              <Text style={[styles.podiumAvatarText, { fontSize: 28 }]}>{top3[0].avatar}</Text>
            </LinearGradient>
            <Text style={[styles.podiumName, { color: colors.text, fontWeight: '800' }]} numberOfLines={1}>{top3[0].name.split(' ')[0]}</Text>
            <Text style={[styles.podiumBooks, { color: colors.mutedForeground }]}>{top3[0].booksRead} books</Text>
            <LinearGradient colors={PODIUM_GRADIENTS[0]} style={[styles.podiumBase, { height: 100 }]}>
              <Text style={styles.podiumRank}>1</Text>
            </LinearGradient>
          </View>

          {/* 3rd place */}
          <View style={[styles.podiumCol, { marginTop: 48 }]}>
            <LinearGradient colors={PODIUM_GRADIENTS[2]} style={styles.podiumAvatar}>
              <Text style={styles.podiumAvatarText}>{top3[2].avatar}</Text>
            </LinearGradient>
            <Text style={[styles.podiumName, { color: colors.text }]} numberOfLines={1}>{top3[2].name.split(' ')[0]}</Text>
            <Text style={[styles.podiumBooks, { color: colors.mutedForeground }]}>{top3[2].booksRead} books</Text>
            <LinearGradient colors={PODIUM_GRADIENTS[2]} style={[styles.podiumBase, { height: 50 }]}>
              <Text style={styles.podiumRank}>3</Text>
            </LinearGradient>
          </View>
        </View>

        {/* Your Rank */}
        <View style={[styles.yourRank, { backgroundColor: 'rgba(99,102,241,0.12)', borderColor: colors.primary, borderWidth: 1, marginHorizontal: 16 }]}>
          <LinearGradient colors={['#6366F1', '#8B5CF6']} style={styles.yourRankAvatar}>
            <Text style={styles.yourRankAvatarText}>{currentUser?.avatar ?? 'Y'}</Text>
          </LinearGradient>
          <View style={{ flex: 1 }}>
            <Text style={[styles.yourRankName, { color: colors.text }]}>{currentUser?.name ?? 'You'}</Text>
            <Text style={[styles.yourRankSub, { color: colors.mutedForeground }]}>{currentUser?.booksRead ?? 0} books read this month</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={[styles.yourRankNum, { color: colors.primary }]}>#11</Text>
            <Text style={[styles.yourRankLabel, { color: colors.mutedForeground }]}>Your rank</Text>
          </View>
        </View>

        {/* Full List */}
        <View style={[styles.listSection, { marginHorizontal: 16, marginTop: 16 }]}>
          {rest.map((entry) => (
            <View key={entry.rank} style={[styles.listRow, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}>
              <Text style={[styles.listRank, { color: colors.mutedForeground }]}>#{entry.rank}</Text>
              <View style={[styles.listAvatar, { backgroundColor: colors.muted }]}>
                <Text style={[styles.listAvatarText, { color: colors.primary }]}>{entry.avatar}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.listName, { color: colors.text }]}>{entry.name}</Text>
                <Text style={[styles.listSub, { color: colors.mutedForeground }]}>{entry.school}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={[styles.listBooks, { color: colors.text }]}>{entry.booksRead}</Text>
                <Text style={[styles.listBooksLabel, { color: colors.mutedForeground }]}>books</Text>
              </View>
              <View style={{ alignItems: 'flex-end', marginLeft: 12 }}>
                <Text style={{ color: '#F59E0B', fontSize: 13, fontWeight: '700' }}>{entry.streak}</Text>
                <Text style={[styles.listBooksLabel, { color: colors.mutedForeground }]}>streak</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 24, flexDirection: 'row', alignItems: 'center' },
  backBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { flex: 1, textAlign: 'center', color: 'white', fontSize: 17, fontWeight: '700' },
  periodRow: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 16, gap: 8 },
  periodBtn: { flex: 1, borderRadius: 20, paddingVertical: 8, alignItems: 'center' },
  periodText: { fontSize: 13, fontWeight: '600' },
  podium: { flexDirection: 'row', justifyContent: 'center', alignItems: 'flex-end', paddingHorizontal: 16, gap: 8, marginBottom: 24 },
  podiumCol: { flex: 1, alignItems: 'center' },
  crownWrap: { marginBottom: 4 },
  podiumAvatar: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  podiumAvatarText: { color: 'white', fontSize: 22, fontWeight: '800' },
  podiumName: { fontSize: 13, fontWeight: '700', marginBottom: 2, textAlign: 'center' },
  podiumBooks: { fontSize: 11, marginBottom: 6, textAlign: 'center' },
  podiumBase: { width: '100%', alignItems: 'center', justifyContent: 'center', borderTopLeftRadius: 8, borderTopRightRadius: 8 },
  podiumRank: { color: 'white', fontSize: 18, fontWeight: '800' },
  yourRank: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, padding: 14, gap: 12 },
  yourRankAvatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  yourRankAvatarText: { color: 'white', fontSize: 18, fontWeight: '700' },
  yourRankName: { fontSize: 15, fontWeight: '700' },
  yourRankSub: { fontSize: 12, marginTop: 2 },
  yourRankNum: { fontSize: 20, fontWeight: '800' },
  yourRankLabel: { fontSize: 11 },
  listSection: { gap: 8 },
  listRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, padding: 12, gap: 10 },
  listRank: { width: 28, fontSize: 13, fontWeight: '600' },
  listAvatar: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  listAvatarText: { fontSize: 15, fontWeight: '700' },
  listName: { fontSize: 14, fontWeight: '600' },
  listSub: { fontSize: 12, marginTop: 2 },
  listBooks: { fontSize: 15, fontWeight: '700' },
  listBooksLabel: { fontSize: 11 },
});
