import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useRef, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, useColorScheme, View } from 'react-native';
import { KeyboardAvoidingView as RNKBAvoidingView } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ChatBubble, type Message } from '@/components/ChatBubble';
import { useColors } from '@/hooks/useColors';

const AI_RESPONSES: Record<string, string> = {
  default: "ನಮಸ್ಕಾರ! I'm your AI Librarian. I can help you find books, get summaries, or recommend your next read. What would you like to know?",
  recommend: "Based on popular reads in our library, I'd suggest:\n\n📚 Wings of Fire by APJ Abdul Kalam — inspiring biography\n📖 Panchatantra — timeless wisdom stories\n🌿 Malgudi Days by R.K. Narayan — beautiful Indian fiction\n\nShall I tell you more about any of these?",
  summary: "I can generate AI summaries for any book in our catalog! Just tell me the book title and I'll provide a summary in English or Kannada. Which book interests you?",
  kannada: "ನಮ್ಮ ಗ್ರಂಥಾಲಯದಲ್ಲಿ ಕನ್ನಡ ಪುಸ್ತಕಗಳಿವೆ:\n\n📗 ಕುವೆಂಪು ಕವನ — ಶ್ರೇಷ್ಠ ಕನ್ನಡ ಕಾವ್ಯ\n📘 ಪಂಚತಂತ್ರ — ನೀತಿ ಕಥೆಗಳು\n\nYou can also get English books summarized in Kannada!",
  borrow: "To borrow a book:\n1. Go to the Book Catalog tab\n2. Find your book and tap it\n3. Press 'Borrow Book'\n4. Or scan the QR code on the physical book!\n\nYou can borrow up to 3 books for 14 days.",
  leaderboard: "The Reading Leaderboard resets monthly! Top readers earn special badges:\n🥇 Gold Reader — 20+ books/month\n🥈 Silver Reader — 10+ books/month\n🥉 Bronze Reader — 5+ books/month\n\nCheck your ranking in the Leaderboard screen!",
};

function getAIResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('recommend') || lower.includes('suggest')) return AI_RESPONSES.recommend;
  if (lower.includes('summary') || lower.includes('about')) return AI_RESPONSES.summary;
  if (lower.includes('kannada') || lower.includes('ಕನ್ನಡ')) return AI_RESPONSES.kannada;
  if (lower.includes('borrow') || lower.includes('issue') || lower.includes('take')) return AI_RESPONSES.borrow;
  if (lower.includes('leaderboard') || lower.includes('rank') || lower.includes('points')) return AI_RESPONSES.leaderboard;
  return AI_RESPONSES.default;
}

const SUGGESTIONS = ['Recommend a book', 'Books in Kannada', 'How to borrow?', 'Leaderboard info'];

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const colors = useColors();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      text: AI_RESPONSES.default,
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatRef = useRef<FlatList>(null);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), text: text.trim(), isUser: true, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));
    const aiMsg: Message = { id: (Date.now() + 1).toString(), text: getAIResponse(text), isUser: false, timestamp: new Date() };
    setMessages(prev => [...prev, aiMsg]);
    setIsTyping(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0D0B26' : colors.background }]}>
      {isDark && <LinearGradient colors={['#1E1A3F', '#0D0B26']} style={StyleSheet.absoluteFill} pointerEvents="none" />}

      {/* Header */}
      <LinearGradient colors={['#6366F1', '#8B5CF6']} style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.aiInfo}>
          <View style={styles.aiAvatarWrap}>
            <Feather name="cpu" size={22} color="white" />
          </View>
          <View>
            <Text style={styles.aiName}>Vidya AI</Text>
            <Text style={styles.aiStatus}>● Online • AI Librarian</Text>
          </View>
        </View>
      </LinearGradient>

      {/* Messages */}
      <FlatList
        ref={flatRef}
        data={messages}
        keyExtractor={m => m.id}
        renderItem={({ item }) => <ChatBubble message={item} />}
        contentContainerStyle={styles.messages}
        onContentSizeChange={() => flatRef.current?.scrollToEnd({ animated: true })}
        ListFooterComponent={isTyping ? (
          <View style={styles.typingRow}>
            <View style={[styles.typingBubble, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}>
              <Text style={[styles.typingText, { color: colors.mutedForeground }]}>Vidya is typing...</Text>
            </View>
          </View>
        ) : null}
      />

      {/* Suggestions */}
      {messages.length <= 1 && (
        <View style={styles.suggestions}>
          <FlatList
            horizontal
            data={SUGGESTIONS}
            keyExtractor={s => s}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.suggestionRow}
            renderItem={({ item }) => (
              <Pressable onPress={() => sendMessage(item)} style={[styles.suggestionChip, { backgroundColor: colors.muted, borderColor: colors.border, borderWidth: 1 }]}>
                <Text style={[styles.suggestionText, { color: colors.text }]}>{item}</Text>
              </Pressable>
            )}
          />
        </View>
      )}

      {/* Input */}
      <RNKBAvoidingView behavior="padding" keyboardVerticalOffset={0}>
        <View style={[styles.inputBar, { backgroundColor: isDark ? '#161332' : colors.surface, borderTopColor: colors.border, borderTopWidth: 1, paddingBottom: insets.bottom + 8 }]}>
          <View style={[styles.inputWrap, { backgroundColor: colors.input, borderColor: colors.border, borderWidth: 1 }]}>
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Ask Vidya anything..."
              placeholderTextColor={colors.mutedForeground}
              style={[styles.input, { color: colors.text }]}
              multiline
              returnKeyType="send"
              onSubmitEditing={() => sendMessage(input)}
            />
          </View>
          <Pressable onPress={() => sendMessage(input)} style={[styles.sendBtn, { opacity: input.trim() ? 1 : 0.5 }]}>
            <LinearGradient colors={['#6366F1', '#8B5CF6']} style={styles.sendGrad}>
              <Feather name="send" size={18} color="white" />
            </LinearGradient>
          </Pressable>
        </View>
      </RNKBAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 16 },
  aiInfo: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  aiAvatarWrap: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  aiName: { color: 'white', fontSize: 17, fontWeight: '700' },
  aiStatus: { color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 2 },
  messages: { paddingHorizontal: 16, paddingVertical: 16, gap: 4 },
  typingRow: { paddingLeft: 16, paddingTop: 8 },
  typingBubble: { alignSelf: 'flex-start', borderRadius: 16, borderBottomLeftRadius: 4, paddingHorizontal: 14, paddingVertical: 10 },
  typingText: { fontSize: 14 },
  suggestions: { paddingVertical: 8 },
  suggestionRow: { paddingHorizontal: 16, gap: 8 },
  suggestionChip: { borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
  suggestionText: { fontSize: 13, fontWeight: '500' },
  inputBar: { paddingHorizontal: 16, paddingTop: 12, gap: 0, flexDirection: 'row', alignItems: 'flex-end', gap: 10 },
  inputWrap: { flex: 1, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, maxHeight: 100 },
  input: { fontSize: 15 },
  sendBtn: { marginBottom: 2 },
  sendGrad: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
});
