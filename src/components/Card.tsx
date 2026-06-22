import React, { useCallback, useRef } from 'react';
import { Pressable, View, Animated } from 'react-native';
import type { ViewStyle } from 'react-native';
import { useTheme } from './ThemeProvider';

export interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  variant?: 'default' | 'elevated';
}

export function Card({ children, onPress, style, variant = 'default' }: CardProps) {
  const { colors, radius } = useTheme();
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
  }, [scale]);

  const handlePressOut = useCallback(() => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  }, [scale]);

  const Wrapper = onPress ? Animated.View : View;
  const inner = (
    <Pressable
      onPress={onPress}
      onPressIn={onPress ? handlePressIn : undefined}
      onPressOut={onPress ? handlePressOut : undefined}
      accessibilityRole={onPress ? 'button' : undefined}
      style={[
        {
          backgroundColor: colors.card,
          borderRadius: radius.md,
          borderWidth: 1,
          borderColor: colors.border,
          overflow: 'hidden',
          ...(variant === 'elevated' ? {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 8,
            elevation: 6,
          } : {}),
        },
        style,
      ]}
    >
      {children}
    </Pressable>
  );

  if (onPress) {
    return (
      <Animated.View style={{ transform: [{ scale }] }}>
        {inner}
      </Animated.View>
    );
  }

  return inner;
}
