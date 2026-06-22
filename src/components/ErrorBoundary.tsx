import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from './ThemeProvider';

interface Props { children: React.ReactNode; }
interface State { hasError: boolean; error: Error | null; }

class ErrorBoundaryInner extends React.Component<Props & { theme: ReturnType<typeof useTheme> }, State> {
  state: State = { hasError: false, error: null };
  static getDerivedStateFromError(error: Error) { return { hasError: true, error }; }
  render() {
    if (!this.state.hasError) return this.props.children;
    const { colors, spacing } = this.props.theme;
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center', padding: spacing.lg }}>
        <Ionicons name="alert-circle" size={64} color={colors.destructive} />
        <Text style={{ fontSize: 20, fontWeight: '700', color: colors.text, marginTop: spacing.lg, marginBottom: spacing.sm }}>Something went wrong</Text>
        <ScrollView style={{ maxHeight: 120, marginBottom: spacing.lg }}>
          <Text style={{ fontSize: 13, color: colors.textSecondary, textAlign: 'center', fontFamily: 'monospace' }}>{this.state.error?.message}</Text>
        </ScrollView>
        <Pressable
          onPress={() => this.setState({ hasError: false, error: null })}
          style={{ backgroundColor: colors.primary, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 }}
        >
          <Text style={{ color: '#FFF', fontWeight: '600' }}>Try Again</Text>
        </Pressable>
      </View>
    );
  }
}

export function ErrorBoundary({ children }: Props) {
  const theme = useTheme();
  return <ErrorBoundaryInner theme={theme}>{children}</ErrorBoundaryInner>;
}
