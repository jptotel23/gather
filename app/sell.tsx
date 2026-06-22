import { View, Text, TextInput, ScrollView, Pressable, Image, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState, useCallback } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '@/components/ThemeProvider';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { CATEGORIES, CONDITIONS } from '@/utils/constants';
import { generateId } from '@/utils/format';
import type { Category, Item } from '@/types';

type Step = 1 | 2 | 3 | 4;
const STEPS = [1, 2, 3, 4] as Step[];
const STEP_LABELS = ['Photos', 'Details', 'Price', 'Review'];

export default function SellScreen() {
  const { colors, spacing, radius } = useTheme();
  const router = useRouter();

  const [step, setStep] = useState<Step>(1);
  const [images, setImages] = useState<string[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('other');
  const [condition, setCondition] = useState<Item['condition']>('good');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');

  const canProceed = useCallback(() => {
    switch (step) {
      case 1: return true;
      case 2: return title.trim().length > 0 && description.trim().length > 0;
      case 3: return price.trim().length > 0 && parseFloat(price) > 0;
      case 4: return true;
      default: return false;
    }
  }, [step, title, description, price]);

  const handleNext = () => {
    if (step < 4 && canProceed()) setStep((step + 1) as Step);
  };

  const handleBack = () => {
    if (step > 1) setStep((step - 1) as Step);
    else router.back();
  };

  const handlePost = () => {
    router.back();
  };

  const renderStepIndicator = () => (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.lg, gap: 0 }}>
      {STEPS.map((s, i) => (
        <View key={s} style={{ flex: 1, alignItems: 'center' }}>
          <View style={{
            width: 32, height: 32, borderRadius: 16,
            backgroundColor: step >= s ? colors.primary : colors.border,
            alignItems: 'center', justifyContent: 'center',
          }}>
            <Text style={{ color: '#FFF', fontSize: 13, fontWeight: '700' }}>{s}</Text>
          </View>
          <Text style={{ fontSize: 11, color: step >= s ? colors.primary : colors.textTertiary, marginTop: 4 }}>
            {STEP_LABELS[i]}
          </Text>
        </View>
      ))}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={{
        flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg,
        paddingTop: 56, paddingBottom: spacing.sm,
      }}>
        <Pressable onPress={handleBack} hitSlop={8} accessibilityLabel="Go back" accessibilityRole="button">
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={{ flex: 1, textAlign: 'center', fontSize: 18, fontWeight: '700', color: colors.text, marginRight: 24 }}>
          Sell
        </Text>
      </View>

      {renderStepIndicator()}

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
        keyboardShouldPersistTaps="handled"
      >
        {step === 1 && (
          <View style={{ gap: spacing.md }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: colors.text }}>Add Photos</Text>
            <Text style={{ fontSize: 14, color: colors.textSecondary }}>Show off your item with great photos.</Text>
            <View style={{
              width: '100%', aspectRatio: 4 / 3, borderRadius: radius.md, borderWidth: 2,
              borderColor: colors.border, borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center',
              backgroundColor: colors.card,
            }}>
              {images.length > 0 ? (
                <Image source={{ uri: images[0] }} style={{ width: '100%', height: '100%', borderRadius: radius.md }} resizeMode="cover" />
              ) : (
                <View style={{ alignItems: 'center', gap: spacing.sm }}>
                  <Ionicons name="camera-outline" size={48} color={colors.textTertiary} />
                  <Text style={{ fontSize: 14, color: colors.textSecondary }}>Tap to add photos</Text>
                </View>
              )}
            </View>
            <Pressable
              onPress={async () => {
                const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
                if (!perm.granted) {
                  Alert.alert('Permission needed', 'Gather needs access to your photos to list items for sale.');
                  return;
                }
                const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsMultipleSelection: false, quality: 0.8 });
                if (!result.canceled && result.assets[0]) {
                  setImages([result.assets[0].uri]);
                }
              }}
              style={{ alignSelf: 'center', paddingHorizontal: spacing.xl, paddingVertical: spacing.sm }}
            >
              <Text style={{ color: colors.primary, fontWeight: '600' }}>Upload Photos</Text>
            </Pressable>
          </View>
        )}

        {step === 2 && (
          <View style={{ gap: spacing.md }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: colors.text }}>Item Details</Text>

            <View style={{ gap: 6 }}>
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.textSecondary, textTransform: 'uppercase' }}>Title</Text>
              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="What are you selling?"
                placeholderTextColor={colors.textTertiary}
                style={{
                  height: 48, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
                  paddingHorizontal: spacing.md, color: colors.text, fontSize: 15, backgroundColor: colors.card,
                }}
                accessibilityLabel="Item title"
                accessibilityRole="text"
              />
            </View>

            <View style={{ gap: 6 }}>
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.textSecondary, textTransform: 'uppercase' }}>Description</Text>
              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="Describe your item..."
                placeholderTextColor={colors.textTertiary}
                multiline
                numberOfLines={4}
                style={{
                  minHeight: 100, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
                  paddingHorizontal: spacing.md, paddingTop: spacing.md, color: colors.text, fontSize: 15,
                  backgroundColor: colors.card, textAlignVertical: 'top',
                }}
                accessibilityLabel="Item description"
                accessibilityRole="text"
              />
            </View>

            <View style={{ gap: 6 }}>
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.textSecondary, textTransform: 'uppercase' }}>Category</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
                {CATEGORIES.filter(c => c.id !== 'all').map(cat => (
                  <Chip
                    key={cat.id}
                    label={cat.label}
                    selected={category === cat.id}
                    onPress={() => setCategory(cat.id as Category)}
                  />
                ))}
              </View>
            </View>

            <View style={{ gap: 6 }}>
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.textSecondary, textTransform: 'uppercase' }}>Condition</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
                {CONDITIONS.map(c => (
                  <Chip
                    key={c.value}
                    label={c.label}
                    selected={condition === c.value}
                    onPress={() => setCondition(c.value as Item['condition'])}
                  />
                ))}
              </View>
            </View>
          </View>
        )}

        {step === 3 && (
          <View style={{ gap: spacing.md }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: colors.text }}>Pricing & Location</Text>

            <View style={{ gap: 6 }}>
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.textSecondary, textTransform: 'uppercase' }}>Price</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
                <Text style={{ fontSize: 20, fontWeight: '700', color: colors.text }}>$</Text>
                <TextInput
                  value={price}
                  onChangeText={setPrice}
                  placeholder="0"
                  placeholderTextColor={colors.textTertiary}
                  keyboardType="decimal-pad"
                  style={{
                    flex: 1, height: 48, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
                    paddingHorizontal: spacing.md, color: colors.text, fontSize: 20, fontWeight: '700',
                    backgroundColor: colors.card,
                  }}
                  accessibilityLabel="Price"
                  accessibilityRole="text"
                />
              </View>
            </View>

            <View style={{ gap: 6 }}>
              <Text style={{ fontSize: 13, fontWeight: '600', color: colors.textSecondary, textTransform: 'uppercase' }}>Location</Text>
              <TextInput
                value={location}
                onChangeText={setLocation}
                placeholder="City, State"
                placeholderTextColor={colors.textTertiary}
                style={{
                  height: 48, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
                  paddingHorizontal: spacing.md, color: colors.text, fontSize: 15, backgroundColor: colors.card,
                }}
                accessibilityLabel="Location"
                accessibilityRole="text"
              />
            </View>
          </View>
        )}

        {step === 4 && (
          <View style={{ gap: spacing.md }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: colors.text }}>Review Your Listing</Text>

            <View style={{
              padding: spacing.md, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border,
              backgroundColor: colors.card, gap: spacing.sm,
            }}>
              {images.length > 0 && (
                <Image source={{ uri: images[0] }} style={{ width: '100%', height: 200, borderRadius: radius.sm }} resizeMode="cover" />
              )}
              <Text style={{ fontSize: 18, fontWeight: '700', color: colors.text }}>{title}</Text>
              <Text style={{ fontSize: 22, fontWeight: '700', color: colors.primary }}>${parseFloat(price || '0').toFixed(2)}</Text>
              <Text style={{ fontSize: 14, color: colors.textSecondary }}>{description}</Text>
              <View style={{ flexDirection: 'row', gap: spacing.sm }}>
                <Text style={{ fontSize: 13, color: colors.primary, fontWeight: '600' }}>
                  {CATEGORIES.find(c => c.id === category)?.label || category}
                </Text>
                <Text style={{ fontSize: 13, color: colors.textTertiary }}>• {condition.replace('_', ' ')}</Text>
              </View>
              {location ? <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}><Ionicons name="location-outline" size={14} color={colors.textSecondary} /><Text style={{ fontSize: 13, color: colors.textSecondary }}> {location}</Text></View> : null}
            </View>

            <Button title="Post Listing" size="xl" onPress={handlePost} icon={<Ionicons name="rocket-outline" size={20} color="#FFF" />} />
          </View>
        )}
      </ScrollView>

      {step < 4 && (
        <View style={{
          flexDirection: 'row', gap: spacing.sm, padding: spacing.lg,
          borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.card,
        }}>
          <Button title="Back" variant="secondary" size="lg" style={{ flex: 1 }} onPress={handleBack} />
          <Button
            title={step === 3 ? 'Review' : 'Next'}
            size="lg"
            style={{ flex: 1 }}
            onPress={handleNext}
            disabled={!canProceed()}
          />
        </View>
      )}
    </KeyboardAvoidingView>
  );
}
