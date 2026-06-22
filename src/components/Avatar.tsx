import React from 'react';
import { View, Text, Image } from 'react-native';
import { useTheme } from './ThemeProvider';

export interface AvatarProps {
  source?: string;
  name: string;
  size?: number;
  showOnlineIndicator?: boolean;
}

export function Avatar({ source, name, size = 40, showOnlineIndicator }: AvatarProps) {
  const { colors } = useTheme();
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const dotSize = 8;
  const dotOffset = 1.5;

  return (
    <View style={{ width: size, height: size }}>
      {source ? (
        <Image
          source={{ uri: source }}
          style={{ width: size, height: size, borderRadius: size / 2 }}
          accessibilityLabel={name}
          accessibilityRole="image"
        />
      ) : (
        <View
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
          }}
          accessibilityLabel={name}
          accessibilityRole="image"
        >
          <Text style={{ color: '#FFFFFF', fontSize: size * 0.4, fontWeight: '700' }}>
            {initials}
          </Text>
        </View>
      )}
      {showOnlineIndicator && (
        <View
          style={{
            position: 'absolute',
            bottom: -dotOffset,
            right: -dotOffset,
            width: dotSize,
            height: dotSize,
            borderRadius: dotSize / 2,
            backgroundColor: colors.success,
            borderWidth: 2,
            borderColor: colors.card,
          }}
        />
      )}
    </View>
  );
}
