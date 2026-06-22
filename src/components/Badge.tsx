import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from './ThemeProvider';

export interface BadgeProps {
  status: 'available' | 'pending' | 'sold';
}

const config = {
  available: { color: '#10B981', label: 'Available' },
  pending: { color: '#F59E0B', label: 'Pending' },
  sold: { color: '#EF4444', label: 'Sold' },
};

export function Badge({ status }: BadgeProps) {
  const { colors, radius } = useTheme();
  const c = config[status];

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        backgroundColor: colors.card,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: radius.full,
        borderWidth: 1,
        borderColor: colors.border,
      }}
      accessibilityLabel={`Status: ${c.label}`}
      accessibilityRole="text"
    >
      <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: c.color }} />
      <Text style={{ fontSize: 11, fontWeight: '600', color: colors.textSecondary }}>{c.label}</Text>
    </View>
  );
}
