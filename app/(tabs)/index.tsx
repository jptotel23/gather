import { View, Text, FlatList, Pressable, ScrollView, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState, useCallback, useMemo } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { ItemCard } from '@/components/ItemCard';
import { SearchBar } from '@/components/SearchBar';
import { Chip } from '@/components/Chip';
import { EmptyState } from '@/components/EmptyState';
import { getMockItems, toggleLike } from '@/utils/mockData';
import { useDebounce } from '@/hooks/useDebounce';
import { CATEGORIES, SORT_OPTIONS } from '@/utils/constants';
import type { Category } from '@/types';

const ALL_CATEGORY = 'all';

export default function FeedScreen() {
  const { colors, spacing } = useTheme();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_CATEGORY);
  const [sortOption, setSortOption] = useState<string>('newest');
  const [refreshing, setRefreshing] = useState(false);
  const debouncedSearch = useDebounce(searchQuery, 300);

  const { items } = useMemo(() => {
    return getMockItems({
      search: debouncedSearch || undefined,
      category: selectedCategory === ALL_CATEGORY ? undefined : selectedCategory as Category,
      sort: sortOption as any,
    });
  }, [debouncedSearch, selectedCategory, sortOption]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  }, []);

  const handleLike = useCallback((itemId: string) => {
    toggleLike(itemId);
  }, []);

  const renderItem = useCallback(({ item }: { item: any }) => (
    <View style={{ flex: 1, maxWidth: '50%' }}>
      <ItemCard
        item={item}
        onPress={() => router.push(`/item/${item.id}`)}
        onLike={() => handleLike(item.id)}
      />
    </View>
  ), [router, handleLike]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ paddingHorizontal: spacing.lg, paddingTop: 60, paddingBottom: spacing.sm, gap: spacing.md, backgroundColor: colors.bg }}>
        <Text style={{ fontSize: 28, fontWeight: '800', color: colors.text }}>Discover</Text>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: spacing.sm }}
          >
            {CATEGORIES.map((cat) => (
              <Chip
                key={cat.id}
                label={cat.label}
                selected={selectedCategory === cat.id}
                onPress={() => setSelectedCategory(cat.id)}
              />
            ))}
          </ScrollView>
          <Pressable
            onPress={() => setSortOption(prev => {
              const idx = SORT_OPTIONS.findIndex(o => o.value === prev);
              return SORT_OPTIONS[(idx + 1) % SORT_OPTIONS.length].value;
            })}
            hitSlop={8}
          >
            <Text style={{ fontSize: 13, color: colors.primary, fontWeight: '600' }}>
              {SORT_OPTIONS.find(o => o.value === sortOption)?.label.split(':')[0] || 'Sort'} ▾
            </Text>
          </Pressable>
        </View>
      </View>

      {items.length === 0 ? (
        <EmptyState
          icon="search-outline"
          title="No items found"
          message="Try adjusting your search or filters."
        />
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={{ gap: spacing.sm, paddingHorizontal: spacing.lg }}
          contentContainerStyle={{ paddingBottom: 100, gap: spacing.sm }}
          refreshing={refreshing}
          onRefresh={onRefresh}
          showsVerticalScrollIndicator={false}
        />
      )}

      <Pressable
        onPress={() => router.push('/sell')}
        style={{
          position: 'absolute', bottom: 24, right: 20,
          width: 56, height: 56, borderRadius: 28,
          backgroundColor: colors.primary,
          alignItems: 'center', justifyContent: 'center',
          shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.4, shadowRadius: 8, elevation: 6,
        }}
        accessibilityLabel="Sell an item"
        accessibilityRole="button"
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </Pressable>
    </View>
  );
}
