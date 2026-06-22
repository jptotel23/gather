import React from 'react';
import { Pressable, View, Text } from 'react-native';
import { useTheme } from './ThemeProvider';
import { Avatar } from './Avatar';
import type { Profile } from '../types';

export interface SellerRowProps {
  profile: Profile;
  onPress?: () => void;
}

export function SellerRow({ profile, onPress }: SellerRowProps) {
  const { colors, spacing, radius } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel={`Seller: ${profile.full_name || profile.name || 'Unknown'}`}
      accessibilityRole="button"
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        padding: spacing.md,
        backgroundColor: colors.card,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      <Avatar name={profile.full_name || profile.name || '?'} source={(profile.avatar_url || profile.avatar) ?? undefined} size={40} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 15, fontWeight: '600', color: colors.text }}>{profile.full_name || profile.name || 'Unknown'}</Text>
        {profile.location && (
          <Text style={{ fontSize: 13, color: colors.textSecondary, marginTop: 2 }}>
            {profile.location}
          </Text>
        )}
      </View>
      <Text style={{ fontSize: 16, color: colors.textTertiary }}>›</Text>
    </Pressable>
  );
}
