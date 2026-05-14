import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Animated, Dimensions, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useApp } from '@/contexts/AppContext';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    image: require('@/assets/images/onboarding1.png'),
    title: 'Your Smart Library',
    subtitle: 'Namma-Pustaka transforms your school library into a digital reading ecosystem',
    gradient: ['#0D0B26', '#1A1040'] as const,
    accent: '#6366F1',
  },
  {
    image: require('@/assets/images/onboarding2.png'),
    title: 'AI Librarian',
    subtitle: 'Ask our AI assistant for book summaries, recommendations, and reading insights in Kannada or English',
    gradient: ['#0B1A26', '#0D2A1A'] as const,
    accent: '#14B8A6',
  },
  {
    image: require('@/assets/images/onboarding3.png'),
    title: 'Read & Earn',
    subtitle: 'Track your reading streaks, earn badges, climb the leaderboard, and inspire your classmates',
    gradient: ['#1A130B', '#26180B'] as const,
    accent: '#F59E0B',
  },
];

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const { completeOnboarding } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }).start();
  }, []);

  const goNext = async () => {
    if (currentIndex < SLIDES.length - 1) {
      const next = currentIndex + 1;
      scrollRef.current?.scrollTo({ x: next * width, animated: true });
      setCurrentIndex(next);
    } else {
      await completeOnboarding();
      router.replace('/auth');
    }
  };

  const slide = SLIDES[currentIndex];

  return (
    <LinearGradient colors={slide.gradient} style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim, paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 }]}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          scrollEnabled={false}
          style={styles.slideScroll}
        >
          {SLIDES.map((s, i) => (
            <View key={i} style={[styles.slide, { width }]}>
              <Image source={s.image} style={styles.illustration} resizeMode="contain" />
            </View>
          ))}
        </ScrollView>

        <View style={styles.textSection}>
          <Text style={styles.title}>{slide.title}</Text>
          <Text style={styles.subtitle}>{slide.subtitle}</Text>
        </View>

        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  backgroundColor: i === currentIndex ? slide.accent : 'rgba(255,255,255,0.25)',
                  width: i === currentIndex ? 24 : 8,
                },
              ]}
            />
          ))}
        </View>

        <Pressable onPress={goNext} style={[styles.button, { backgroundColor: slide.accent }]}>
          <Text style={styles.buttonText}>
            {currentIndex < SLIDES.length - 1 ? 'Continue' : 'Get Started'}
          </Text>
        </Pressable>

        {currentIndex < SLIDES.length - 1 && (
          <Pressable onPress={goNext} style={styles.skip}>
            <Text style={styles.skipText}>Skip</Text>
          </Pressable>
        )}
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, alignItems: 'center' },
  slideScroll: { flex: 0, height: 320 },
  slide: { height: 320, alignItems: 'center', justifyContent: 'center' },
  illustration: { width: 260, height: 260 },
  textSection: { paddingHorizontal: 32, alignItems: 'center', marginTop: 24, flex: 1 },
  title: { fontSize: 28, fontWeight: '800', color: 'white', textAlign: 'center', marginBottom: 12, letterSpacing: -0.5 },
  subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.65)', textAlign: 'center', lineHeight: 24 },
  dots: { flexDirection: 'row', gap: 6, marginBottom: 32, alignItems: 'center' },
  dot: { height: 8, borderRadius: 4 },
  button: { width: width - 64, height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  buttonText: { color: 'white', fontSize: 17, fontWeight: '700' },
  skip: { padding: 12 },
  skipText: { color: 'rgba(255,255,255,0.5)', fontSize: 15 },
});
