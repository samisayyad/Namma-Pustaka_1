import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useRef } from 'react';
import { Alert, Animated, Pressable, ScrollView, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useApp } from '@/contexts/AppContext';
import { useColors } from '@/hooks/useColors';

export default function BookDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { books, currentUser, borrowBook, returnBook } = useApp();
  const flipAnim = useRef(new Animated.Value(0)).current;
  const [flipped, setFlipped] = React.useState(false);

  const book = books.find(b => b.id === id);
  if (!book) return null;

  const isBorrowed = currentUser?.borrowedBooks.includes(book.id) ?? false;

  const handleFlip = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Animated.timing(flipAnim, { toValue: flipped ? 0 : 1, duration: 400, useNativeDriver: true }).start();
    setFlipped(!flipped);
  };

  const frontRotate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const backRotate = flipAnim.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });

  const handleBorrow = () => {
    if (isBorrowed) {
      Alert.alert('Return Book', `Return "${book.title}"?`, [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Return', onPress: () => { returnBook(book.id); Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } },
      ]);
    } else if (!book.available) {
      Alert.alert('Not Available', 'This book is currently borrowed by another student.');
    } else {
      borrowBook(book.id);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0D0B26' : colors.background }]}>
      {isDark && <LinearGradient colors={['#1E1A3F', '#0D0B26']} style={StyleSheet.absoluteFill} pointerEvents="none" />}

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Pressable onPress={() => router.back()} style={[styles.backBtn, { backgroundColor: colors.muted }]}>
          <Feather name="arrow-left" size={20} color={colors.text} />
        </Pressable>
        <Pressable onPress={handleFlip} style={[styles.flipBtn, { backgroundColor: colors.muted }]}>
          <Feather name="refresh-cw" size={18} color={colors.primary} />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}>
        {/* Book Cover with Flip Animation */}
        <View style={styles.coverSection}>
          <View style={styles.flipContainer}>
            <Animated.View style={[styles.coverSide, { transform: [{ rotateY: frontRotate }] }]}>
              <LinearGradient colors={book.gradient} style={styles.cover} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                <Text style={styles.coverLetter}>{book.title.charAt(0)}</Text>
                <Text style={styles.coverTitle}>{book.title}</Text>
                <Text style={styles.coverAuthor}>{book.author}</Text>
              </LinearGradient>
            </Animated.View>
            <Animated.View style={[styles.coverSide, styles.coverBack, { transform: [{ rotateY: backRotate }], backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}>
              <View style={{ padding: 20, alignItems: 'center' }}>
                <Feather name="info" size={32} color={colors.primary} />
                <Text style={[styles.backTitle, { color: colors.text }]}>{book.language}</Text>
                <Text style={[styles.backSub, { color: colors.mutedForeground }]}>{book.pages} pages</Text>
                <Text style={[styles.backSub, { color: colors.mutedForeground }]}>{book.totalBorrows} total borrows</Text>
              </View>
            </Animated.View>
          </View>
        </View>

        {/* Info */}
        <View style={styles.content}>
          <View style={[styles.categoryBadge, { backgroundColor: colors.muted }]}>
            <Text style={[styles.categoryText, { color: colors.primary }]}>{book.category}</Text>
          </View>
          <Text style={[styles.title, { color: colors.text }]}>{book.title}</Text>
          <Text style={[styles.author, { color: colors.mutedForeground }]}>by {book.author}</Text>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Feather name="star" size={16} color="#F59E0B" />
              <Text style={[styles.metaText, { color: colors.text }]}>{book.rating}</Text>
            </View>
            <View style={[styles.dot, { backgroundColor: colors.border }]} />
            <View style={styles.metaItem}>
              <Feather name="book" size={16} color={colors.mutedForeground} />
              <Text style={[styles.metaText, { color: colors.text }]}>{book.pages} pages</Text>
            </View>
            <View style={[styles.dot, { backgroundColor: colors.border }]} />
            <View style={styles.metaItem}>
              <Feather name="globe" size={16} color={colors.mutedForeground} />
              <Text style={[styles.metaText, { color: colors.text }]}>{book.language}</Text>
            </View>
          </View>

          {/* Status */}
          <View style={[styles.statusCard, { backgroundColor: isBorrowed ? 'rgba(99,102,241,0.12)' : book.available ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)' }]}>
            <Feather
              name={isBorrowed ? 'check-circle' : book.available ? 'check-circle' : 'x-circle'}
              size={18}
              color={isBorrowed ? '#6366F1' : book.available ? '#10B981' : '#EF4444'}
            />
            <Text style={[styles.statusText, { color: isBorrowed ? '#6366F1' : book.available ? '#10B981' : '#EF4444' }]}>
              {isBorrowed ? `You have this • Due: ${book.dueDate}` : book.available ? 'Available in Library' : `Borrowed by ${book.borrowedBy} • Due: ${book.dueDate}`}
            </Text>
          </View>

          {/* AI Summary */}
          <View style={[styles.summaryCard, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}>
            <View style={styles.summaryHeader}>
              <LinearGradient colors={['#6366F1', '#8B5CF6']} style={styles.aiIcon}>
                <Feather name="cpu" size={14} color="white" />
              </LinearGradient>
              <Text style={[styles.summaryTitle, { color: colors.text }]}>AI Summary</Text>
            </View>
            <Text style={[styles.summary, { color: colors.mutedForeground }]}>{book.summary}</Text>
          </View>

          {/* Action Button */}
          <Pressable onPress={handleBorrow}>
            <LinearGradient
              colors={isBorrowed ? ['#EF4444', '#DC2626'] : book.available ? ['#6366F1', '#8B5CF6'] : ['#6B7280', '#4B5563']}
              style={styles.borrowBtn}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Feather name={isBorrowed ? 'rotate-ccw' : 'book-open'} size={20} color="white" />
              <Text style={styles.borrowText}>
                {isBorrowed ? 'Return Book' : book.available ? 'Borrow Book' : 'Not Available'}
              </Text>
            </LinearGradient>
          </Pressable>

          <Pressable onPress={() => router.push('/qr-scanner')} style={[styles.scanBtn, { borderColor: colors.border, borderWidth: 1 }]}>
            <Feather name="camera" size={18} color={colors.primary} />
            <Text style={[styles.scanText, { color: colors.primary }]}>Scan QR Code Instead</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 8 },
  backBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  flipBtn: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  coverSection: { alignItems: 'center', paddingVertical: 24 },
  flipContainer: { width: 160, height: 220 },
  coverSide: { position: 'absolute', width: 160, height: 220, backfaceVisibility: 'hidden', borderRadius: 16, overflow: 'hidden' },
  cover: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  coverLetter: { fontSize: 64, fontWeight: '800', color: 'rgba(255,255,255,0.3)', position: 'absolute' },
  coverTitle: { color: 'white', fontSize: 16, fontWeight: '800', textAlign: 'center', marginBottom: 8, zIndex: 1 },
  coverAuthor: { color: 'rgba(255,255,255,0.7)', fontSize: 12, textAlign: 'center', zIndex: 1 },
  coverBack: { alignItems: 'center', justifyContent: 'center', borderRadius: 16 },
  backTitle: { fontSize: 16, fontWeight: '700', marginTop: 8 },
  backSub: { fontSize: 13, marginTop: 4 },
  content: { paddingHorizontal: 20, gap: 16 },
  categoryBadge: { alignSelf: 'flex-start', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  categoryText: { fontSize: 12, fontWeight: '600' },
  title: { fontSize: 24, fontWeight: '800', letterSpacing: -0.5 },
  author: { fontSize: 15 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { fontSize: 14, fontWeight: '500' },
  dot: { width: 4, height: 4, borderRadius: 2 },
  statusCard: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 12, padding: 12 },
  statusText: { fontSize: 13, fontWeight: '500', flex: 1 },
  summaryCard: { borderRadius: 16, padding: 16, gap: 10 },
  summaryHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  aiIcon: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  summaryTitle: { fontSize: 15, fontWeight: '700' },
  summary: { fontSize: 14, lineHeight: 22 },
  borrowBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, borderRadius: 16, padding: 16 },
  borrowText: { color: 'white', fontSize: 16, fontWeight: '700' },
  scanBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 14, padding: 14 },
  scanText: { fontSize: 14, fontWeight: '600' },
});
