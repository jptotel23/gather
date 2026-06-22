import { View, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { useMemo, useCallback, useState } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { ItemCard } from '@/components/ItemCard';
import { EmptyState } from '@/components/EmptyState';
import { getMockItems, toggleSave } from '@/utils/mockData';

export default function SavedScreen() {
  const { colors, spacing } = useTheme();
  const router = useRouter();
  const [refreshKey, setRefreshKey] = useState(0);

  const savedItems = useMemo(() => {
    const all = getMockItems({}).items;
    return all.filter(item => item.saved_by_user);
  }, [refreshKey]);

  const handleToggleSave = useCallback((itemId: string) => {
    toggleSave(itemId);
    setRefreshKey(k => k + 1);
  }, []);

  const renderItem = useCallback(({ item }: { item: any }) => (
    <View style={{ flex: 1, maxWidth: '50%' }}>
      <ItemCard
        item={item}
        onPress={() => router.push(`/item/${item.id}`)}
        onLike={() => handleToggleSave(item.id)}
      />
    </View>
  ), [router, handleToggleSave]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ paddingHorizontal: spacing.lg, paddingTop: 60, paddingBottom: spacing.md }}>
        {/* ponytail: inline title, trivial header */}
      </View>
      {savedItems.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="No saved items yet"
          message="Tap the heart on any item to save it for later."
        />
      ) : (
        <FlatList
          data={savedItems}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={{ gap: spacing.sm, paddingHorizontal: spacing.lg }}
          contentContainerStyle={{ paddingBottom: 40, gap: spacing.sm }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
