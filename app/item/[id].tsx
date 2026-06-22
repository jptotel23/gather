import { View, Text, ScrollView, Pressable, TextInput, Image, FlatList, Dimensions } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState, useMemo, useCallback, useRef } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { Badge } from '@/components/Badge';
import { Avatar } from '@/components/Avatar';
import { Button } from '@/components/Button';
import { Comment } from '@/components/Comment';
import { getMockItem, getMockConversations, addMockComment, toggleLike, toggleSave, addMockMessage } from '@/utils/mockData';
import { formatPrice, formatTimeAgo } from '@/utils/format';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function ItemDetailScreen() {
  const { colors, spacing, radius } = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [commentText, setCommentText] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const scrollRef = useRef<FlatList>(null);

  const item = useMemo(() => id ? getMockItem(id) : undefined, [id, refreshKey]);
  const conv = useMemo(() => {
    if (!item) return undefined;
    return getMockConversations().find(c => c.participant_ids.includes(item.seller_id));
  }, [item]);

  if (!item) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: colors.textTertiary }}>Item not found</Text>
      </View>
    );
  }

  const handleSendMessage = () => {
    if (conv) {
      router.push(`/chat/${conv.id}`);
    } else {
      addMockMessage('conv_' + Date.now(), 'Hi! Is this still available?');
      router.push('/messages');
    }
  };

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    addMockComment(item.id, commentText.trim());
    setCommentText('');
    setRefreshKey(k => k + 1);
  };

  const handleLike = () => {
    toggleLike(item.id);
    setRefreshKey(k => k + 1);
  };

  const handleSave = () => {
    toggleSave(item.id);
    setRefreshKey(k => k + 1);
  };

  const getComments = () => {
    const { getMockItem } = require('@/utils/mockData');
    return getMockItem(item.id)?.comments || [];
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
        <View style={{ position: 'relative' }}>
          <FlatList
            ref={scrollRef}
            data={item.images}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
              setImageIndex(idx);
            }}
            renderItem={({ item: uri }) => (
              <Image
                source={{ uri }}
                style={{ width: SCREEN_WIDTH, height: SCREEN_WIDTH * 9 / 16 }}
                resizeMode="cover"
              />
            )}
            keyExtractor={(_, i) => String(i)}
          />
          <Pressable
            onPress={() => router.back()}
            style={{
              position: 'absolute', top: 50, left: spacing.md, width: 36, height: 36, borderRadius: 18,
              backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center',
            }}
            accessibilityLabel="Go back"
            accessibilityRole="button"
          >
            <Ionicons name="arrow-back" size={20} color="#FFF" />
          </Pressable>

          {item.images.length > 1 && (
            <View style={{
              position: 'absolute', bottom: spacing.md, alignSelf: 'center',
              flexDirection: 'row', gap: 6,
            }}>
              {item.images.map((_, i) => (
                <View key={i} style={{
                  width: 8, height: 8, borderRadius: 4,
                  backgroundColor: i === imageIndex ? colors.primary : 'rgba(255,255,255,0.5)',
                }} />
              ))}
            </View>
          )}
        </View>

        <View style={{ padding: spacing.lg, gap: spacing.md }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <View style={{ flex: 1, gap: 4 }}>
              <Badge status={item.status} />
              <Text style={{ fontSize: 24, fontWeight: '800', color: colors.text, marginTop: spacing.xs }}>
                {item.title}
              </Text>
              <Text style={{ fontSize: 28, fontWeight: '700', color: colors.primary }}>
                {formatPrice(item.price)}
              </Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            {item.location && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                <Ionicons name="location-outline" size={14} color={colors.textSecondary} /><Text style={{ fontSize: 13, color: colors.textSecondary }}> {item.location}</Text>
              </View>
            )}
            <Text style={{ fontSize: 13, color: colors.textSecondary }}>
              • {item.condition.replace('_', ' ')}
            </Text>
          </View>

          <Text style={{ fontSize: 15, color: colors.textSecondary, lineHeight: 22 }}>
            {item.description}
          </Text>

          <Pressable
            onPress={() => {}}
            style={{
              flexDirection: 'row', alignItems: 'center', gap: spacing.md,
              padding: spacing.md, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
              backgroundColor: colors.card,
            }}
            accessibilityLabel={`Seller: ${item.seller?.full_name || item.seller?.name || 'Unknown'}`}
            accessibilityRole="button"
          >
            <Avatar name={item.seller?.full_name || item.seller?.name || '?'} source={(item.seller?.avatar_url || item.seller?.avatar) ?? undefined} size={40} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 15, fontWeight: '600', color: colors.text }}>
                {item.seller?.full_name || item.seller?.name || 'Unknown'}
              </Text>
              <Text style={{ fontSize: 13, color: colors.textSecondary, marginTop: 2 }}>
                {item.seller?.location || 'Location unknown'}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
          </Pressable>

          <View style={{ borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.md, gap: spacing.sm }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.text }}>
              Comments ({item.comments_count})
            </Text>

            <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
              <TextInput
                value={commentText}
                onChangeText={setCommentText}
                placeholder="Add a comment..."
                placeholderTextColor={colors.textTertiary}
                style={{
                  flex: 1, height: 40, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
                  paddingHorizontal: spacing.md, color: colors.text, fontSize: 14, backgroundColor: colors.card,
                }}
                accessibilityLabel="Add a comment"
                accessibilityRole="text"
              />
              <Pressable
                onPress={handleAddComment}
                disabled={!commentText.trim()}
                style={{
                  width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary,
                  alignItems: 'center', justifyContent: 'center', opacity: commentText.trim() ? 1 : 0.4,
                }}
                accessibilityLabel="Post comment"
                accessibilityRole="button"
              >
                <Ionicons name="arrow-up" size={18} color="#FFF" />
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={{
        flexDirection: 'row', gap: spacing.sm, paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md, backgroundColor: colors.card,
        borderTopWidth: 1, borderTopColor: colors.border,
      }}>
        <Pressable
          onPress={handleLike}
          style={{
            width: 48, height: 48, borderRadius: 24, borderWidth: 1, borderColor: colors.border,
            alignItems: 'center', justifyContent: 'center',
          }}
          accessibilityLabel={item.liked_by_user ? 'Unlike' : 'Like'}
          accessibilityRole="button"
        >
          <Ionicons name={item.liked_by_user ? 'heart' : 'heart-outline'} size={22} color={item.liked_by_user ? '#EF4444' : colors.textTertiary} />
        </Pressable>
        <Pressable
          onPress={handleSave}
          style={{
            width: 48, height: 48, borderRadius: 24, borderWidth: 1, borderColor: colors.border,
            alignItems: 'center', justifyContent: 'center',
          }}
          accessibilityLabel={item.saved_by_user ? 'Unsave' : 'Save'}
          accessibilityRole="button"
        >
          <Ionicons name={item.saved_by_user ? 'bookmark' : 'bookmark-outline'} size={22} color={colors.primary} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <Button
            title="Message Seller"
            icon={<Ionicons name="chatbubble-outline" size={18} color="#FFF" />}
            onPress={handleSendMessage}
            size="lg"
          />
        </View>
        <View style={{ flex: 1 }}>
          <Button
            title="Buy Now"
            variant="secondary"
            icon={<Ionicons name="cash-outline" size={18} color={colors.primary} />}
            onPress={() => {}}
            size="lg"
            disabled={item.status === 'sold'}
          />
        </View>
      </View>
    </View>
  );
}
