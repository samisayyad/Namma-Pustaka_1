import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useColors } from '@/hooks/useColors';

export interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatBubbleProps {
  message: Message;
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const colors = useColors();
  const time = message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  if (message.isUser) {
    return (
      <View style={[styles.row, styles.userRow]}>
        <LinearGradient colors={['#6366F1', '#8B5CF6']} style={styles.userBubble} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
          <Text style={styles.userText}>{message.text}</Text>
        </LinearGradient>
        <Text style={[styles.time, { color: colors.mutedForeground }]}>{time}</Text>
      </View>
    );
  }

  return (
    <View style={styles.row}>
      <View style={[styles.aiAvatar, { backgroundColor: colors.muted }]}>
        <Text style={[styles.aiAvatarText, { color: colors.primary }]}>AI</Text>
      </View>
      <View style={{ maxWidth: '80%' }}>
        <View style={[styles.aiBubble, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}>
          <Text style={[styles.aiText, { color: colors.text }]}>{message.text}</Text>
        </View>
        <Text style={[styles.time, { color: colors.mutedForeground }]}>{time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-end', marginVertical: 4, gap: 8 },
  userRow: { justifyContent: 'flex-end' },
  userBubble: { maxWidth: '75%', borderRadius: 18, borderBottomRightRadius: 4, padding: 12 },
  userText: { color: 'white', fontSize: 15, lineHeight: 22 },
  aiBubble: { borderRadius: 18, borderBottomLeftRadius: 4, padding: 12 },
  aiText: { fontSize: 15, lineHeight: 22 },
  aiAvatar: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  aiAvatarText: { fontSize: 11, fontWeight: '700' },
  time: { fontSize: 11, marginTop: 4, marginHorizontal: 4 },
});
