import { View, Text, TextInput, Pressable, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { Button } from '@/components/Button';
import { useAuthStore } from '@/store/authStore';

export default function AuthScreen() {
  const { colors, spacing, radius, typography } = useTheme();
  const router = useRouter();
  const { signIn, signInWithOAuth, isLoading } = useAuthStore();
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);

  const handleMagicLink = async () => {
    if (!email.trim()) return;
    setSending(true);
    try {
      await signIn(email.trim());
      Alert.alert('Magic Link Sent', 'Check your email for the sign-in link.');
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to send magic link.');
    } finally {
      setSending(false);
    }
  };

  const handleOAuth = async (provider: 'google' | 'apple') => {
    try {
      await signInWithOAuth(provider);
    } catch (e: any) {
      Alert.alert('Error', e.message || `Failed to sign in with ${provider}.`);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={{ flex: 1, justifyContent: 'center', paddingHorizontal: spacing.xxl }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={{ alignItems: 'center', gap: spacing.sm, marginBottom: spacing.xxxl }}>
          <View style={{
            width: 80, height: 80, borderRadius: 24, backgroundColor: colors.primary,
            alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md,
          }}>
            <Text style={{ fontSize: 36, color: '#FFF' }}>G</Text>
          </View>
          <Text style={{
            fontSize: typography.h1, fontWeight: '800', color: colors.text, letterSpacing: -0.5,
          }}>
            Gather
          </Text>
          <Text style={{
            fontSize: typography.body, color: colors.textSecondary, textAlign: 'center',
          }}>
            Buy and sell with your community.
          </Text>
        </View>

        <View style={{ gap: spacing.md }}>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor={colors.textTertiary}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            style={{
              height: 52, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
              paddingHorizontal: spacing.md, color: colors.text, fontSize: 16, backgroundColor: colors.card,
            }}
            accessibilityLabel="Email address"
            accessibilityRole="text"
          />

          <Button
            title="Send Magic Link"
            icon={<Ionicons name="mail-outline" size={18} color="#FFF" />}
            size="xl"
            onPress={handleMagicLink}
            loading={sending}
            disabled={!email.trim()}
          />
        </View>

        <View style={{
          flexDirection: 'row', alignItems: 'center', marginVertical: spacing.xxl, gap: spacing.md,
        }}>
          <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
          <Text style={{ fontSize: 13, color: colors.textTertiary }}>or</Text>
          <View style={{ flex: 1, height: 1, backgroundColor: colors.border }} />
        </View>

        <View style={{ gap: spacing.sm }}>
          <Button
            title="Continue with Google"
            variant="secondary"
            size="lg"
            icon={<Ionicons name="logo-google" size={18} color={colors.primary} />}
            onPress={() => handleOAuth('google')}
          />
          <Button
            title="Continue with Apple"
            variant="secondary"
            size="lg"
            icon={<Ionicons name="logo-apple" size={18} color={colors.primary} />}
            onPress={() => handleOAuth('apple')}
          />
        </View>

        <Text style={{
          fontSize: 12, color: colors.textTertiary, textAlign: 'center', marginTop: spacing.xxl, lineHeight: 18,
        }}>
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
