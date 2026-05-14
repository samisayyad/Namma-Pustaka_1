import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { GlassCard } from '@/components/GlassCard';
import { useApp } from '@/contexts/AppContext';
import { useColors } from '@/hooks/useColors';

const BADGES = [
  { id: '1', name: 'First Book', icon: 'book', gradient: ['#6366F1', '#8B5CF6'] as const, earned: true },
  { id: '2', name: 'Week Streak', icon: 'zap', gradient: ['#F59E0B', '#D97706'] as const, earned: true },
  { id: '3', name: 'Speed Reader', icon: 'wind', gradient: ['#14B8A6', '#0D9488'] as const, earned: false },
  { id: '4', name: 'Top 10', icon: 'award', gradient: ['#EC4899', '#BE185D'] as const, earned: false },
  { id: '5', name: 'Bookworm', icon: 'heart', gradient: ['#10B981', '#059669'] as const, earned: false },
  { id: '6', name: 'Scholar', icon: 'star', gradient: ['#0EA5E9', '#0284C7'] as const, earned: false },
];

const MENU_ITEMS = [
  { icon: 'book-open', label: 'My Borrowed Books', route: null },
  { icon: 'clock', label: 'Reading History', route: null },
  { icon: 'bar-chart-2', label: 'Analytics', route: '/analytics' },
  { icon: 'award', label: 'Leaderboard', route: '/leaderboard' },
  { icon: 'settings', label: 'Settings', route: null },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { currentUser, books, logout } = useApp();

  const borrowedBooks = books.filter(b => currentUser?.borrowedBooks.includes(b.id));

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: async () => { await logout(); router.replace('/auth'); } },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0D0B26' : colors.background }]}>
      {isDark && <LinearGradient colors={['#1E1A3F', '#0D0B26']} style={StyleSheet.absoluteFill} pointerEvents="none" />}

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Hero */}
        <LinearGradient colors={['#6366F1', '#8B5CF6']} style={[styles.hero, { paddingTop: insets.top + 20 }]}>
          <View style={styles.avatarWrap}>
            <Text style={styles.avatarText}>{currentUser?.avatar ?? 'U'}</Text>
          </View>
          <Text style={styles.heroName}>{currentUser?.name}</Text>
          <Text style={styles.heroSub}>{currentUser?.grade ? `${currentUser.grade} • ` : ''}{currentUser?.school}</Text>
          <View style={styles.roleTag}>
            <Text style={styles.roleTagText}>{currentUser?.role === 'teacher' ? '👩‍🏫 Teacher' : '📚 Student Reader'}</Text>
          </View>
        </LinearGradient>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[
            { label: 'Books Read', value: currentUser?.booksRead ?? 0, gradient: ['#6366F1', '#8B5CF6'] as const },
            { label: 'Day Streak', value: currentUser?.currentStreak ?? 0, gradient: ['#F59E0B', '#D97706'] as const },
            { label: 'Points', value: currentUser?.totalPoints ?? 0, gradient: ['#14B8A6', '#0D9488'] as const },
          ].map(s => (
            <LinearGradient key={s.label} colors={s.gradient} style={styles.statCard}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </LinearGradient>
          ))}
        </View>

        {/* Badges */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Achievements</Text>
          <View style={styles.badgesGrid}>
            {BADGES.map(badge => (
              <View key={badge.id} style={styles.badgeItem}>
                <LinearGradient
                  colors={badge.earned ? badge.gradient : ['#3A3A3A', '#555555']}
                  style={[styles.badgeIcon, { opacity: badge.earned ? 1 : 0.4 }]}
                >
                  <Feather name={badge.icon as any} size={20} color="white" />
                </LinearGradient>
                <Text style={[styles.badgeName, { color: badge.earned ? colors.text : colors.mutedForeground }]}>{badge.name}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Borrowed Books */}
        {borrowedBooks.length > 0 && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Currently Borrowed</Text>
            <View style={styles.borrowedList}>
              {borrowedBooks.map(b => (
                <GlassCard key={b.id} style={[styles.borrowedCard, { borderColor: colors.border }]}>
                  <LinearGradient colors={b.gradient} style={styles.borrowedCover}>
                    <Text style={styles.borrowedCoverText}>{b.title.charAt(0)}</Text>
                  </LinearGradient>
                  <View style={styles.borrowedInfo}>
                    <Text style={[styles.borrowedTitle, { color: colors.text }]}>{b.title}</Text>
                    <Text style={[styles.borrowedAuthor, { color: colors.mutedForeground }]}>{b.author}</Text>
                    <Text style={[styles.dueDate, { color: '#F59E0B' }]}>Due: {b.dueDate}</Text>
                  </View>
                </GlassCard>
              ))}
            </View>
          </View>
        )}

        {/* Menu */}
        <View style={styles.section}>
          <GlassCard style={{ borderColor: colors.border, borderWidth: 1 }}>
            {MENU_ITEMS.map((item, i) => (
              <Pressable
                key={item.label}
                onPress={() => { if (item.route) router.push(item.route as any); }}
                style={[styles.menuItem, { borderBottomColor: colors.border, borderBottomWidth: i < MENU_ITEMS.length - 1 ? 1 : 0 }]}
              >
                <View style={[styles.menuIconWrap, { backgroundColor: colors.muted }]}>
                  <Feather name={item.icon as any} size={16} color={colors.primary} />
                </View>
                <Text style={[styles.menuLabel, { color: colors.text }]}>{item.label}</Text>
                <Feather name="chevron-right" size={16} color={colors.mutedForeground} />
              </Pressable>
            ))}
          </GlassCard>
        </View>

        {/* Logout */}
        <View style={[styles.section, { marginTop: 8 }]}>
          <Pressable onPress={handleLogout} style={[styles.logoutBtn, { borderColor: colors.destructive, borderWidth: 1 }]}>
            <Feather name="log-out" size={16} color={colors.destructive} />
            <Text style={[styles.logoutText, { color: colors.destructive }]}>Logout</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: { paddingBottom: 24, paddingHorizontal: 20, alignItems: 'center' },
  avatarWrap: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { color: 'white', fontSize: 32, fontWeight: '800' },
  heroName: { color: 'white', fontSize: 22, fontWeight: '700', marginBottom: 4 },
  heroSub: { color: 'rgba(255,255,255,0.7)', fontSize: 14, marginBottom: 10 },
  roleTag: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6 },
  roleTagText: { color: 'white', fontSize: 13, fontWeight: '500' },
  statsRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, marginTop: -1, marginBottom: 24 },
  statCard: { flex: 1, borderRadius: 14, padding: 14, alignItems: 'center' },
  statValue: { color: 'white', fontSize: 22, fontWeight: '800' },
  statLabel: { color: 'rgba(255,255,255,0.8)', fontSize: 11, marginTop: 2, textAlign: 'center' },
  section: { paddingHorizontal: 16, marginBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 14 },
  badgesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  badgeItem: { width: 70, alignItems: 'center', gap: 6 },
  badgeIcon: { width: 50, height: 50, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  badgeName: { fontSize: 11, textAlign: 'center', fontWeight: '500' },
  borrowedList: { gap: 10 },
  borrowedCard: { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 12 },
  borrowedCover: { width: 44, height: 60, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  borrowedCoverText: { color: 'white', fontSize: 18, fontWeight: '800' },
  borrowedInfo: { flex: 1, gap: 3 },
  borrowedTitle: { fontSize: 14, fontWeight: '600' },
  borrowedAuthor: { fontSize: 12 },
  dueDate: { fontSize: 12, fontWeight: '600' },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  menuIconWrap: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: '500' },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 14, padding: 14 },
  logoutText: { fontSize: 15, fontWeight: '600' },
});
