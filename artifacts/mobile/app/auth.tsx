import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useApp, type UserRole } from '@/contexts/AppContext';
import { useColors } from '@/hooks/useColors';

export default function AuthScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const { login } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [loading, setLoading] = useState(false);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const switchMode = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start();
    setIsLogin(!isLogin);
  };

  const handleSubmit = async () => {
    if (!name.trim()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    await login(name.trim(), role);
    router.replace('/(tabs)');
  };

  return (
    <LinearGradient colors={['#0D0B26', '#1E1A3F', '#0D0B26']} style={styles.container}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 40 }]}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View style={{ opacity: fadeAnim, alignItems: 'center' }}>
          <LinearGradient colors={['#6366F1', '#8B5CF6']} style={styles.logoWrap}>
            <Feather name="book-open" size={36} color="white" />
          </LinearGradient>
          <Text style={styles.appName}>Namma-Pustaka</Text>
          <Text style={styles.tagline}>ನಮ್ಮ ಪುಸ್ತಕ • Our Library</Text>
        </Animated.View>

        <View style={[styles.card, { backgroundColor: 'rgba(255,255,255,0.07)', borderColor: 'rgba(255,255,255,0.12)', borderWidth: 1 }]}>
          <Text style={styles.cardTitle}>{isLogin ? 'Welcome Back' : 'Join the Library'}</Text>

          <View style={styles.field}>
            <Text style={styles.label}>Your Name</Text>
            <View style={[styles.inputWrap, { backgroundColor: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.15)', borderWidth: 1 }]}>
              <Feather name="user" size={16} color="rgba(255,255,255,0.5)" />
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Enter your full name"
                placeholderTextColor="rgba(255,255,255,0.3)"
                style={styles.input}
                autoCapitalize="words"
              />
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>I am a</Text>
            <View style={styles.roleRow}>
              {(['student', 'teacher'] as UserRole[]).map(r => (
                <Pressable
                  key={r}
                  onPress={() => setRole(r)}
                  style={[
                    styles.roleBtn,
                    { borderColor: role === r ? '#6366F1' : 'rgba(255,255,255,0.15)', backgroundColor: role === r ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.05)' },
                  ]}
                >
                  <Feather
                    name={r === 'student' ? 'book' : 'briefcase'}
                    size={18}
                    color={role === r ? '#6366F1' : 'rgba(255,255,255,0.5)'}
                  />
                  <Text style={[styles.roleName, { color: role === r ? '#6366F1' : 'rgba(255,255,255,0.5)' }]}>
                    {r.charAt(0).toUpperCase() + r.slice(1)}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          <TouchableOpacity onPress={handleSubmit} disabled={!name.trim() || loading} activeOpacity={0.85}>
            <LinearGradient
              colors={!name.trim() ? ['#3A3770', '#3A3770'] : ['#6366F1', '#8B5CF6']}
              style={styles.submitBtn}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.submitText}>{loading ? 'Opening Library...' : isLogin ? 'Enter Library' : 'Join Now'}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <Pressable onPress={switchMode} style={styles.switchBtn}>
          <Text style={styles.switchText}>
            {isLogin ? "New here? " : "Already a member? "}
            <Text style={{ color: '#6366F1', fontWeight: '600' }}>
              {isLogin ? 'Create account' : 'Sign in'}
            </Text>
          </Text>
        </Pressable>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 24, alignItems: 'center' },
  logoWrap: { width: 80, height: 80, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  appName: { fontSize: 28, fontWeight: '800', color: 'white', letterSpacing: -0.5 },
  tagline: { fontSize: 14, color: 'rgba(255,255,255,0.5)', marginTop: 4, marginBottom: 36 },
  card: { width: '100%', borderRadius: 24, padding: 24, gap: 20 },
  cardTitle: { fontSize: 20, fontWeight: '700', color: 'white', marginBottom: 4 },
  field: { gap: 8 },
  label: { fontSize: 13, fontWeight: '500', color: 'rgba(255,255,255,0.6)' },
  inputWrap: { flexDirection: 'row', alignItems: 'center', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 14, gap: 10 },
  input: { flex: 1, color: 'white', fontSize: 15 },
  roleRow: { flexDirection: 'row', gap: 12 },
  roleBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 12, borderWidth: 1.5, padding: 14 },
  roleName: { fontSize: 14, fontWeight: '600' },
  submitBtn: { borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  submitText: { color: 'white', fontSize: 16, fontWeight: '700' },
  switchBtn: { marginTop: 24, padding: 8 },
  switchText: { color: 'rgba(255,255,255,0.5)', fontSize: 15 },
});
