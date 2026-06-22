import { View, Text, FlatList, TextInput, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState, useMemo, useCallback, useRef } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { Avatar } from '@/components/Avatar';
import { getMockMessages, getMockConversations, addMockMessage } from '@/utils/mockData';
import { formatTimeAgo } from '@/utils/format';
import { useAuthStore } from '@/store/authStore';

export default function ChatScreen() {
  const { colors, spacing, radius } = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [text, setText] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const conversation = useMemo(() => {
    return getMockConversations().find(c => c.id === id);
  }, [id]);

  const messages = useMemo(() => {
    return id ? getMockMessages(id) : [];
  }, [id, refreshKey]);

  const { profile } = useAuthStore();

  const handleSend = useCallback(() => {
    if (!text.trim() || !id) return;
    addMockMessage(id, text.trim());
    setText('');
    setRefreshKey(k => k + 1);
    setTimeout(() => flatListRef.current?.scrollToOffset({ offset: 0, animated: true }), 100);
  }, [text, id]);

  const renderMessage = useCallback(({ item }: { item: any }) => {
    const isMine = item.sender_id === 'current_user' || item.sender_id === profile?.id;
    return (
      <View style={{
        alignItems: isMine ? 'flex-end' : 'flex-start',
        marginVertical: 4,
      }}>
        <View style={{
          maxWidth: '80%',
          backgroundColor: isMine ? colors.primary : colors.card,
          borderRadius: radius.lg,
          borderBottomRightRadius: isMine ? 4 : radius.lg,
          borderBottomLeftRadius: isMine ? radius.lg : 4,
          paddingHorizontal: spacing.md,
          paddingVertical: spacing.sm,
        }}>
          <Text style={{
            fontSize: 15, color: isMine ? '#FFFFFF' : colors.text, lineHeight: 20,
          }}>
            {item.text}
          </Text>
        </View>
        <Text style={{
          fontSize: 11, color: colors.textTertiary, marginTop: 2, marginHorizontal: spacing.xs,
        }}>
          {formatTimeAgo(item.created_at)}
          {isMine && item.read_at ? ' ✓✓' : ''}
        </Text>
      </View>
    );
  }, [colors, spacing, radius, profile]);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={{
        flexDirection: 'row', alignItems: 'center', gap: spacing.md,
        paddingHorizontal: spacing.lg, paddingTop: 56, paddingBottom: spacing.sm,
        backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border,
      }}>
        <Pressable onPress={() => router.back()} hitSlop={8} accessibilityLabel="Go back" accessibilityRole="button">
          <Text style={{ fontSize: 24, color: colors.text }}>←</Text>
        </Pressable>
        <Avatar
          name={conversation?.participant?.full_name || conversation?.participant?.name || '?'}
          source={(conversation?.participant?.avatar_url || conversation?.participant?.avatar) ?? undefined}
          size={36}
        />
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: colors.text }}>
            {conversation?.participant?.full_name || conversation?.participant?.name || 'Chat'}
          </Text>
        </View>
      </View>

      <FlatList
        ref={flatListRef}
        data={[...messages].reverse()}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        inverted
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingVertical: spacing.sm }}
        showsVerticalScrollIndicator={false}
      />

      <View style={{
        flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
        paddingHorizontal: spacing.lg, paddingVertical: spacing.sm,
        backgroundColor: colors.card, borderTopWidth: 1, borderTopColor: colors.border,
      }}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Message..."
          placeholderTextColor={colors.textTertiary}
          multiline
          style={{
            flex: 1, maxHeight: 100, borderRadius: radius.full, borderWidth: 1, borderColor: colors.border,
            paddingHorizontal: spacing.md, paddingVertical: spacing.sm, color: colors.text, fontSize: 15,
            backgroundColor: colors.bg,
          }}
          accessibilityLabel="Message input"
          accessibilityRole="text"
        />
        <Pressable
          onPress={handleSend}
          disabled={!text.trim()}
          style={{
            width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary,
            alignItems: 'center', justifyContent: 'center', opacity: text.trim() ? 1 : 0.4,
          }}
          accessibilityLabel="Send message"
          accessibilityRole="button"
        >
          <Text style={{ color: '#FFF', fontSize: 16 }}>↑</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}
