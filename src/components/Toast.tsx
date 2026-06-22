import React, { useEffect, useRef } from 'react';
import { Animated, Text, Pressable } from 'react-native';
import { useTheme } from './ThemeProvider';

export interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  onDismiss?: () => void;
  visible: boolean;
}

const typeColors = { success: '#10B981', error: '#EF4444', info: '#7C3AED' };

export function Toast({ message, type = 'info', onDismiss, visible }: ToastProps) {
  const { colors, radius } = useTheme();
  const translateY = useRef(new Animated.Value(100)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(translateY, { toValue: 0, duration: 250, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start();

      const timer = setTimeout(() => {
        Animated.parallel([
          Animated.timing(translateY, { toValue: 100, duration: 200, useNativeDriver: true }),
          Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }),
        ]).start(() => onDismiss?.());
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Animated.View
      style={{
        position: 'absolute',
        bottom: 24,
        left: 16,
        right: 16,
        transform: [{ translateY }],
        opacity,
        backgroundColor: colors.card,
        borderRadius: radius.md,
        borderLeftWidth: 4,
        borderLeftColor: typeColors[type],
        paddingHorizontal: 16,
        paddingVertical: 14,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
        zIndex: 9999,
      }}
      accessibilityRole="alert"
      accessibilityLabel={message}
    >
      <Text style={{ flex: 1, color: colors.text, fontSize: 14 }}>{message}</Text>
      <Pressable onPress={onDismiss} hitSlop={8} accessibilityLabel="Dismiss" accessibilityRole="button">
        <Text style={{ color: colors.textTertiary, fontSize: 16, marginLeft: 12 }}>✕</Text>
      </Pressable>
    </Animated.View>
  );
}
