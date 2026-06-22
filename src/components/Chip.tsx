import React from 'react';
import { Pressable, Text } from 'react-native';
import { useTheme } from './ThemeProvider';

export interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

export function Chip({ label, selected, onPress }: ChipProps) {
  const { colors, radius } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ selected: !!selected }}
      style={{
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: radius.full,
        backgroundColor: selected ? colors.primary : 'transparent',
        borderWidth: 1,
        borderColor: selected ? colors.primary : colors.border,
      }}
    >
      <Text
        style={{
          fontSize: 13,
          fontWeight: '600',
          color: selected ? '#FFFFFF' : colors.textSecondary,
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
