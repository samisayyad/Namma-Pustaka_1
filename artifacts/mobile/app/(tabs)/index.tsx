import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useRef } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BookCard } from '@/components/BookCard';
import { CategoryChip } from '@/components/CategoryChip';
import { GlassCard } from '@/components/GlassCard';
import { SearchBar } from '@/components/SearchBar';
import { StatCard } from '@/components/StatCard';
import { useApp } from '@/contexts/AppContext';
import { useColors } from '@/hooks/useColors';

const CATEGORIES = ['All', 'Fiction', 'Biography', 'History', 'Children', 'Kannada', 'Academic'];

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { currentUser, books } = useApp();
  const [search, setSearch] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const scrollY = useRef(new Animated.Value(0)).current;

  const featuredBook = books[0];
  const popularBooks = books.filter(b => b.totalBorrows > 30).slice(0, 6);
  const newArrivals = books.slice(-4);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0D0B26' : colors.background }]}>
      {isDark && (
        <LinearGradient
          colors={['#1E1A3F', '#0D0B26']}
          style={StyleSheet.absoluteFill}
          pointerEvents="none"
        />
      )}

      <Animated.ScrollView
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header */}
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <View>
            <Text style={[styles.greeting, { color: colors.mutedForeground }]}>{greeting} 👋</Text>
            <Text style={[styles.userName, { color: colors.text }]}>{currentUser?.name ?? 'Reader'}</Text>
          </View>
          <Pressable onPress={() => router.push('/leaderboard')} style={[styles.notifBtn, { backgroundColor: colors.muted }]}>
            <Feather name="award" size={20} color={colors.primary} />
          </Pressable>
        </View>

        {/* Search Bar */}
        <View style={styles.section}>
          <SearchBar value={search} onChangeText={setSearch} />
        </View>

        {/* Stats Row */}
        {currentUser?.role === 'student' && (
          <View style={styles.section}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.statsRow}>
              <StatCard label="Books Read" value={currentUser.booksRead} icon="book" gradient={['#6366F1', '#8B5CF6']} />
              <StatCard label="Day Streak" value={`${currentUser.currentStreak}🔥`} icon="zap" gradient={['#F59E0B', '#D97706']} />
              <StatCard label="Points" value={currentUser.totalPoints} icon="star" gradient={['#14B8A6', '#0D9488']} />
            </ScrollView>
          </View>
        )}

        {/* Featured Book */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Featured Book</Text>
          <Pressable onPress={() => router.push({ pathname: '/book/[id]', params: { id: featuredBook.id } })}>
            <GlassCard style={styles.featured}>
              <LinearGradient
                colors={[...featuredBook.gradient, 'transparent']}
                style={styles.featuredGrad}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              />
              <View style={styles.featuredContent}>
                <LinearGradient colors={featuredBook.gradient} style={styles.featuredCover}>
                  <Text style={styles.featuredCoverText}>{featuredBook.title.charAt(0)}</Text>
                </LinearGradient>
                <View style={styles.featuredInfo}>
                  <View style={[styles.featuredBadge, { backgroundColor: colors.primary }]}>
                    <Text style={styles.featuredBadgeText}>Top Pick</Text>
                  </View>
                  <Text style={[styles.featuredTitle, { color: colors.text }]} numberOfLines={2}>{featuredBook.title}</Text>
                  <Text style={[styles.featuredAuthor, { color: colors.mutedForeground }]}>{featuredBook.author}</Text>
                  <View style={styles.ratingRow}>
                    <Feather name="star" size={14} color="#F59E0B" />
                    <Text style={[styles.rating, { color: colors.mutedForeground }]}>{featuredBook.rating} • {featuredBook.pages} pages</Text>
                  </View>
                </View>
              </View>
            </GlassCard>
          </Pressable>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Browse</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
            {CATEGORIES.map(cat => (
              <CategoryChip
                key={cat}
                label={cat}
                selected={selectedCategory === cat}
                onPress={() => setSelectedCategory(cat)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Popular Books */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Popular Books</Text>
            <Pressable onPress={() => router.push('/(tabs)/catalog')}>
              <Text style={[styles.seeAll, { color: colors.primary }]}>See all</Text>
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.booksList}>
            {popularBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </ScrollView>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <Pressable onPress={() => router.push('/qr-scanner')} style={styles.actionBtn}>
              <LinearGradient colors={['#6366F1', '#4F46E5']} style={styles.actionIcon}>
                <Feather name="camera" size={22} color="white" />
              </LinearGradient>
              <Text style={[styles.actionLabel, { color: colors.text }]}>Scan QR</Text>
            </Pressable>
            <Pressable onPress={() => router.push('/(tabs)/chat')} style={styles.actionBtn}>
              <LinearGradient colors={['#14B8A6', '#0D9488']} style={styles.actionIcon}>
                <Feather name="message-circle" size={22} color="white" />
              </LinearGradient>
              <Text style={[styles.actionLabel, { color: colors.text }]}>AI Chat</Text>
            </Pressable>
            <Pressable onPress={() => router.push('/leaderboard')} style={styles.actionBtn}>
              <LinearGradient colors={['#F59E0B', '#D97706']} style={styles.actionIcon}>
                <Feather name="award" size={22} color="white" />
              </LinearGradient>
              <Text style={[styles.actionLabel, { color: colors.text }]}>Leaderboard</Text>
            </Pressable>
            {currentUser?.role === 'teacher' && (
              <Pressable onPress={() => router.push('/teacher')} style={styles.actionBtn}>
                <LinearGradient colors={['#EC4899', '#BE185D']} style={styles.actionIcon}>
                  <Feather name="bar-chart-2" size={22} color="white" />
                </LinearGradient>
                <Text style={[styles.actionLabel, { color: colors.text }]}>Dashboard</Text>
              </Pressable>
            )}
          </View>
        </View>

        {/* New Arrivals */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>New Arrivals</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.booksList}>
            {newArrivals.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </ScrollView>
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 16 },
  greeting: { fontSize: 14 },
  userName: { fontSize: 22, fontWeight: '700', letterSpacing: -0.3 },
  notifBtn: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 14 },
  seeAll: { fontSize: 14, fontWeight: '500' },
  statsRow: { flexDirection: 'row', gap: 12 },
  chips: { flexDirection: 'row', gap: 8, paddingBottom: 4 },
  booksList: { gap: 12, paddingBottom: 4 },
  featured: { padding: 16, overflow: 'hidden' },
  featuredGrad: { ...StyleSheet.absoluteFillObject, opacity: 0.08 },
  featuredContent: { flexDirection: 'row', gap: 16, alignItems: 'center' },
  featuredCover: { width: 80, height: 110, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  featuredCoverText: { color: 'white', fontSize: 32, fontWeight: '800' },
  featuredInfo: { flex: 1, gap: 6 },
  featuredBadge: { alignSelf: 'flex-start', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  featuredBadgeText: { color: 'white', fontSize: 11, fontWeight: '600' },
  featuredTitle: { fontSize: 17, fontWeight: '700', lineHeight: 22 },
  featuredAuthor: { fontSize: 13 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  rating: { fontSize: 13 },
  actionsGrid: { flexDirection: 'row', gap: 12, flexWrap: 'wrap' },
  actionBtn: { alignItems: 'center', gap: 8, width: 70 },
  actionIcon: { width: 56, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  actionLabel: { fontSize: 12, fontWeight: '500', textAlign: 'center' },
});
