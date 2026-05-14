import { Feather } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Animated, Easing, Platform, Pressable, StyleSheet, Text, useColorScheme, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useApp } from '@/contexts/AppContext';
import { useColors } from '@/hooks/useColors';

export default function QRScannerScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const { books, currentUser, borrowBook, returnBook } = useApp();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [result, setResult] = useState<{ action: string; book: (typeof books)[0] } | null>(null);
  const scanLineAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scanLineAnim, { toValue: 1, duration: 2000, easing: Easing.linear, useNativeDriver: true }),
        Animated.timing(scanLineAnim, { toValue: 0, duration: 0, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);

  const scanLineY = scanLineAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 230] });

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (scanned) return;
    const book = books.find(b => b.id === data || b.title.toLowerCase().includes(data.toLowerCase()));
    if (!book) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      setResult(null);
      setScanned(true);
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const isBorrowed = currentUser?.borrowedBooks.includes(book.id);
    setResult({ action: isBorrowed ? 'return' : 'borrow', book });
    setScanned(true);
  };

  // Web / no camera: show simulated scanner
  if (Platform.OS === 'web') {
    return <SimulatedScanner insets={insets} colors={colors} isDark={isDark} books={books} currentUser={currentUser} borrowBook={borrowBook} returnBook={returnBook} scanLineY={scanLineY} />;
  }

  if (!permission) return <View style={[styles.container, { backgroundColor: isDark ? '#0D0B26' : colors.background }]} />;

  if (!permission.granted) {
    return (
      <View style={[styles.container, styles.center, { backgroundColor: isDark ? '#0D0B26' : colors.background }]}>
        <Feather name="camera-off" size={48} color={colors.mutedForeground} />
        <Text style={[styles.permTitle, { color: colors.text }]}>Camera Access Needed</Text>
        <Text style={[styles.permSub, { color: colors.mutedForeground }]}>We need camera access to scan book QR codes</Text>
        <Pressable onPress={requestPermission}>
          <LinearGradient colors={['#6366F1', '#8B5CF6']} style={styles.permBtn}>
            <Text style={styles.permBtnText}>Allow Camera</Text>
          </LinearGradient>
        </Pressable>
        <Pressable onPress={() => router.back()} style={styles.cancelBtn}>
          <Text style={[styles.cancelText, { color: colors.mutedForeground }]}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      />

      {/* Overlay */}
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <LinearGradient colors={['rgba(0,0,0,0.7)', 'transparent']} style={styles.topOverlay} />
        <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={styles.bottomOverlay} />
      </View>

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color="white" />
        </Pressable>
        <Text style={styles.headerTitle}>Scan Book QR</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Scanner Frame */}
      <View style={styles.frameContainer}>
        <View style={styles.frame}>
          <View style={[styles.corner, styles.tl]} />
          <View style={[styles.corner, styles.tr]} />
          <View style={[styles.corner, styles.bl]} />
          <View style={[styles.corner, styles.br]} />
          <Animated.View style={[styles.scanLine, { transform: [{ translateY: scanLineY }] }]} />
        </View>
        <Text style={styles.scanHint}>Point at the QR code on the book</Text>
      </View>

      {/* Result Panel */}
      {scanned && (
        <View style={[styles.resultPanel, { backgroundColor: result ? 'rgba(99,102,241,0.95)' : 'rgba(239,68,68,0.95)' }]}>
          {result ? (
            <>
              <Text style={styles.resultTitle}>{result.action === 'borrow' ? 'Borrow' : 'Return'}: {result.book.title}</Text>
              <Text style={styles.resultAuthor}>{result.book.author}</Text>
              <View style={styles.resultBtns}>
                <Pressable
                  style={styles.confirmBtn}
                  onPress={() => {
                    if (result.action === 'borrow') borrowBook(result.book.id);
                    else returnBook(result.book.id);
                    router.back();
                  }}
                >
                  <Text style={styles.confirmText}>{result.action === 'borrow' ? 'Confirm Borrow' : 'Confirm Return'}</Text>
                </Pressable>
                <Pressable onPress={() => { setScanned(false); setResult(null); }} style={styles.rescanBtn}>
                  <Text style={styles.rescanText}>Scan Again</Text>
                </Pressable>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.resultTitle}>Book not found</Text>
              <Pressable onPress={() => { setScanned(false); }} style={styles.rescanBtn}>
                <Text style={styles.rescanText}>Try Again</Text>
              </Pressable>
            </>
          )}
        </View>
      )}
    </View>
  );
}

function SimulatedScanner({ insets, colors, isDark, books, currentUser, borrowBook, returnBook, scanLineY }: any) {
  const [selected, setSelected] = useState<string>('');

  return (
    <View style={[styles.container, { backgroundColor: '#0D0B26' }]}>
      <LinearGradient colors={['rgba(99,102,241,0.3)', 'rgba(13,11,38,0.95)']} style={StyleSheet.absoluteFill} />
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Feather name="arrow-left" size={22} color="white" />
        </Pressable>
        <Text style={styles.headerTitle}>QR Book Scanner</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.frameContainer}>
        <View style={[styles.frame, { backgroundColor: 'rgba(0,0,0,0.5)' }]}>
          <View style={[styles.corner, styles.tl]} />
          <View style={[styles.corner, styles.tr]} />
          <View style={[styles.corner, styles.bl]} />
          <View style={[styles.corner, styles.br]} />
          <Animated.View style={[styles.scanLine, { transform: [{ translateY: scanLineY }] }]} />
          <View style={styles.cameraIcon}>
            <Feather name="camera" size={40} color="rgba(255,255,255,0.3)" />
            <Text style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, marginTop: 8, textAlign: 'center' }}>Camera preview{'\n'}(native device only)</Text>
          </View>
        </View>
        <Text style={styles.scanHint}>Select a book to simulate scanning</Text>
      </View>

      <View style={{ paddingHorizontal: 20, marginTop: 16 }}>
        <Text style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, marginBottom: 10, textAlign: 'center' }}>Quick select book:</Text>
        {books.slice(0, 4).map((b: any) => {
          const isBorrowed = currentUser?.borrowedBooks.includes(b.id);
          return (
            <Pressable
              key={b.id}
              onPress={() => {
                if (isBorrowed) returnBook(b.id);
                else if (b.available) borrowBook(b.id);
                router.back();
              }}
              style={{ flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, marginBottom: 8, backgroundColor: 'rgba(255,255,255,0.08)', gap: 12, borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1 }}
            >
              <LinearGradient colors={b.gradient} style={{ width: 36, height: 36, borderRadius: 8, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: 'white', fontWeight: '800' }}>{b.title.charAt(0)}</Text>
              </LinearGradient>
              <Text style={{ color: 'white', fontSize: 14, flex: 1 }} numberOfLines={1}>{b.title}</Text>
              <Text style={{ color: isBorrowed ? '#F59E0B' : b.available ? '#10B981' : '#EF4444', fontSize: 12, fontWeight: '600' }}>
                {isBorrowed ? 'Return' : b.available ? 'Borrow' : 'Out'}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { alignItems: 'center', justifyContent: 'center', padding: 40, gap: 16 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 20, zIndex: 10 },
  backBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { color: 'white', fontSize: 17, fontWeight: '700' },
  frameContainer: { alignItems: 'center', flex: 1, justifyContent: 'center' },
  frame: { width: 250, height: 250, borderRadius: 16, overflow: 'hidden', position: 'relative' },
  corner: { position: 'absolute', width: 24, height: 24, borderColor: '#6366F1', borderWidth: 3 },
  tl: { top: 0, left: 0, borderBottomWidth: 0, borderRightWidth: 0, borderTopLeftRadius: 8 },
  tr: { top: 0, right: 0, borderBottomWidth: 0, borderLeftWidth: 0, borderTopRightRadius: 8 },
  bl: { bottom: 0, left: 0, borderTopWidth: 0, borderRightWidth: 0, borderBottomLeftRadius: 8 },
  br: { bottom: 0, right: 0, borderTopWidth: 0, borderLeftWidth: 0, borderBottomRightRadius: 8 },
  scanLine: { position: 'absolute', left: 0, right: 0, height: 2, backgroundColor: '#6366F1', shadowColor: '#6366F1', shadowRadius: 8, shadowOpacity: 0.8 },
  cameraIcon: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  scanHint: { color: 'rgba(255,255,255,0.6)', fontSize: 14, marginTop: 20, textAlign: 'center' },
  resultPanel: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 24, borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  resultTitle: { color: 'white', fontSize: 18, fontWeight: '700', marginBottom: 4 },
  resultAuthor: { color: 'rgba(255,255,255,0.7)', fontSize: 14, marginBottom: 16 },
  resultBtns: { flexDirection: 'row', gap: 12 },
  confirmBtn: { flex: 1, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 12, padding: 14, alignItems: 'center' },
  confirmText: { color: 'white', fontSize: 14, fontWeight: '700' },
  rescanBtn: { flex: 1, backgroundColor: 'transparent', borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)' },
  rescanText: { color: 'rgba(255,255,255,0.8)', fontSize: 14, fontWeight: '600' },
  permTitle: { fontSize: 20, fontWeight: '700', textAlign: 'center' },
  permSub: { fontSize: 14, textAlign: 'center', lineHeight: 22 },
  permBtn: { borderRadius: 14, paddingHorizontal: 32, paddingVertical: 14 },
  permBtnText: { color: 'white', fontSize: 15, fontWeight: '700' },
  cancelBtn: { padding: 12 },
  cancelText: { fontSize: 14 },
  topOverlay: { height: 120 },
  bottomOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 200 },
});
