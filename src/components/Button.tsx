import React, { useCallback, useRef } from 'react';
import { Pressable, Text, ActivityIndicator, ViewStyle, Animated } from 'react-native';
import { useTheme } from './ThemeProvider';

export interface ButtonProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
}

const sizeMap = { sm: 32, md: 40, lg: 48, xl: 56 };
const fontMap = { sm: 13, md: 15, lg: 17, xl: 19 };

export function Button({ title, variant = 'primary', size = 'md', loading, disabled, icon, onPress, style }: ButtonProps) {
  const { colors, radius } = useTheme();
  const opacity = useRef(new Animated.Value(1)).current;

  const height = sizeMap[size];
  const isPrimary = variant === 'primary';
  const isSecondary = variant === 'secondary';
  const isDestructive = variant === 'destructive';

  const bgColor = isPrimary ? colors.primary : isDestructive ? colors.destructive : 'transparent';
  const txtColor = isPrimary || isDestructive ? '#FFFFFF' : isSecondary ? colors.primary : colors.text;
  const borderClr = isSecondary ? colors.primary : isDestructive ? colors.destructive : 'transparent';

  const handlePressIn = useCallback(() => {
    Animated.timing(opacity, { toValue: 0.8, duration: 100, useNativeDriver: true }).start();
  }, [opacity]);

  const handlePressOut = useCallback(() => {
    Animated.timing(opacity, { toValue: 1, duration: 100, useNativeDriver: true }).start();
  }, [opacity]);

  return (
    <Animated.View style={{ opacity }}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        accessibilityLabel={title}
        accessibilityRole="button"
        accessibilityState={{ disabled: disabled || loading }}
        style={[
          {
            height,
            backgroundColor: bgColor,
            borderWidth: isSecondary ? 1 : 0,
            borderColor: borderClr,
            borderRadius: radius.md,
            paddingHorizontal: size === 'sm' ? 12 : size === 'md' ? 16 : size === 'lg' ? 20 : 24,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            opacity: disabled ? 0.4 : 1,
          },
          style,
        ]}
      >
        {(loading) ? (
          <ActivityIndicator size="small" color={txtColor} />
        ) : (
          <>
            {icon ? <>{icon}</> : null}
            <Text style={{ color: txtColor, fontSize: fontMap[size], fontWeight: '600' }}>
              {title}
            </Text>
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}
