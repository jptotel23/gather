import React, { useCallback, useRef } from 'react';
import { View, Text, Image, Pressable, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './ThemeProvider';
import { Badge } from './Badge';
import { Avatar } from './Avatar';
import type { Item } from '../types';

export interface ItemCardProps {
  item: Item;
  onPress?: () => void;
  onLike?: () => void;
}

export function ItemCard({ item, onPress, onLike }: ItemCardProps) {
  const { colors, radius, spacing } = useTheme();
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.spring(scale, { toValue: 0.97, useNativeDriver: true }).start();
  }, [scale]);

  const handlePressOut = useCallback(() => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  }, [scale]);

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        accessibilityLabel={`${item.title}, $${item.price}`}
        accessibilityRole="button"
        style={{
          backgroundColor: colors.card,
          borderRadius: radius.md,
          borderWidth: 1,
          borderColor: colors.border,
          overflow: 'hidden',
        }}
      >
        <View style={{ aspectRatio: 4 / 3, backgroundColor: colors.border }}>
          {item.images[0] ? (
            <Image
              source={{ uri: item.images[0] }}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
          ) : (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="image-outline" size={32} color={colors.textTertiary} />
            </View>
          )}

          <View style={{ position: 'absolute', top: spacing.sm, left: spacing.sm }}>
            <Badge status={item.status} />
          </View>

          <Pressable
            onPress={onLike}
            hitSlop={8}
            accessibilityLabel={item.liked_by_user ? 'Unlike' : 'Like'}
            accessibilityRole="button"
            style={{ position: 'absolute', top: spacing.sm, right: spacing.sm }}
          >
            <Ionicons name={item.liked_by_user ? 'heart' : 'heart-outline'} size={22} color={item.liked_by_user ? '#EF4444' : colors.textTertiary} />
          </Pressable>
        </View>

        <View style={{ padding: spacing.md, gap: 4 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: '700',
              color: colors.primary,
              fontVariant: ['tabular-nums'],
            }}
          >
            ${item.price.toLocaleString()}
          </Text>

          <Text
            numberOfLines={2}
            style={{ fontSize: 15, fontWeight: '600', color: colors.text, lineHeight: 20 }}
          >
            {item.title}
          </Text>

          <Text
            numberOfLines={1}
            style={{ fontSize: 13, color: colors.textSecondary }}
          >
            {item.description}
          </Text>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: spacing.xs,
              paddingTop: spacing.sm,
              borderTopWidth: 1,
              borderTopColor: colors.border,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Avatar name={item.seller?.name || item.seller?.full_name || '?'} source={(item.seller?.avatar || item.seller?.avatar_url) ?? undefined} size={24} />
              <Text style={{ fontSize: 12, color: colors.textSecondary }}>{item.seller?.name || item.seller?.full_name || 'Unknown'}</Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                <Ionicons name="heart-outline" size={12} color={colors.textSecondary} />
                <Text style={{ fontSize: 12, color: colors.textSecondary }}> {item.likes_count}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                <Ionicons name="chatbubble-outline" size={12} color={colors.textSecondary} />
                <Text style={{ fontSize: 12, color: colors.textSecondary }}> {item.comments_count}</Text>
              </View>
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}
