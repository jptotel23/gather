import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from './ThemeProvider';
import { Avatar } from './Avatar';
import type { Comment as CommentType } from '../types';

export interface CommentProps {
  comment: CommentType;
}

function timeAgo(dateStr: string): string {
  const now = Date.now();
  const then = new Date(dateStr).getTime();
  const diff = Math.floor((now - then) / 1000);
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
  if (diff < 2592000) return `${Math.floor(diff / 86400)}d`;
  return `${Math.floor(diff / 2592000)}mo`;
}

export function Comment({ comment }: CommentProps) {
  const { colors, spacing } = useTheme();
  const user = comment.user;

  return (
    <View
      style={{
        flexDirection: 'row',
        gap: spacing.sm,
        paddingVertical: spacing.sm,
      }}
      accessibilityLabel={`Comment by ${user?.name || user?.full_name || 'Unknown'}`}
      accessibilityRole="text"
    >
      <Avatar name={user?.name || user?.full_name || '?'} source={(user?.avatar || user?.avatar_url) ?? undefined} size={32} />
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Text style={{ fontSize: 13, fontWeight: '700', color: colors.text }}>
            {user?.name || user?.full_name || 'Unknown'}
          </Text>
          <Text style={{ fontSize: 11, color: colors.textTertiary }}>
            {timeAgo(comment.created_at)}
          </Text>
        </View>
        <Text style={{ fontSize: 14, color: colors.textSecondary, lineHeight: 19, marginTop: 2 }}>
          {comment.text}
        </Text>
      </View>
    </View>
  );
}
