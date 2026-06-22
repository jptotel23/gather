import { View, Text, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useMemo, useCallback, useState } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { Avatar } from '@/components/Avatar';
import { EmptyState } from '@/components/EmptyState';
import { Badge } from '@/components/Badge';
import { getMockConversations } from '@/utils/mockData';
import { formatTimeAgo } from '@/utils/format';

export default function MessagesScreen() {
  const { colors, spacing } = useTheme();
  const router = useRouter();
  const [refreshKey, setRefreshKey] = useState(0);
  const conversations = useMemo(() => getMockConversations(), [refreshKey]);

  const renderItem = useCallback(({ item }: { item: any }) => (
    <Pressable
      onPress={() => router.push(`/chat/${item.id}`)}
      style={{
        flexDirection: 'row', alignItems: 'center', gap: spacing.md,
        paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
        backgroundColor: colors.card, borderBottomWidth: 1, borderBottomColor: colors.border,
      }}
      accessibilityLabel={`Conversation with ${item.participant?.name || 'Unknown'}`}
      accessibilityRole="button"
    >
      <Avatar
        name={item.participant?.name || '?'}
        source={item.participant?.avatar}
        size={48}
        showOnlineIndicator
      />
      <View style={{ flex: 1, gap: 4 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontSize: 15, fontWeight: '600', color: colors.text }}>
            {item.participant?.name || 'Unknown'}
          </Text>
          <Text style={{ fontSize: 12, color: colors.textTertiary }}>
            {item.last_message_at ? formatTimeAgo(item.last_message_at) : ''}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          {item.unread_count > 0 && (
            <View style={{
              width: 8, height: 8, borderRadius: 4,
              backgroundColor: colors.primary,
            }} />
          )}
          <Text
            numberOfLines={1}
            style={{
              flex: 1, fontSize: 14, color: item.unread_count > 0 ? colors.text : colors.textSecondary,
              fontWeight: item.unread_count > 0 ? '600' : '400',
            }}
          >
            {item.last_message || 'No messages yet'}
          </Text>
        </View>
      </View>
    </Pressable>
  ), [router, colors, spacing]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ paddingHorizontal: spacing.lg, paddingTop: 60, paddingBottom: spacing.md }}>
        <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text }}>Messages</Text>
      </View>
      {conversations.length === 0 ? (
        <EmptyState
          icon="chatbubble-outline"
          title="No messages yet"
          message="Start a conversation by messaging a seller about an item."
        />
      ) : (
        <FlatList
          data={conversations}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
