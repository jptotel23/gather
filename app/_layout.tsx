import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/utils/queryClient';
import { ThemeProvider } from '@/components/ThemeProvider';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { useEffect, useCallback } from 'react';
import { useAuthStore } from '@/store/authStore';
import { View, Text, Pressable } from 'react-native';

export default function RootLayout() {
  const { initialize } = useAuthStore();

  useEffect(() => { initialize(); }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <StatusBar style="light" />
            <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="item/[id]" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
              <Stack.Screen name="sell" options={{ presentation: 'modal', animation: 'slide_from_bottom' }} />
              <Stack.Screen name="chat/[id]" options={{ presentation: 'modal', animation: 'slide_from_right' }} />
              <Stack.Screen name="auth" options={{ presentation: 'fullScreenModal' }} />
            </Stack>
          </ThemeProvider>
        </QueryClientProvider>
      </ErrorBoundary>
    </GestureHandlerRootView>
  );
}
