import { View, Text, ScrollView, Pressable, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useState, useMemo, useCallback } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { Avatar } from '@/components/Avatar';
import { Button } from '@/components/Button';
import { ItemCard } from '@/components/ItemCard';
import { getMockProfile, getMockItems } from '@/utils/mockData';
import { useAuthStore } from '@/store/authStore';

type Tab = 'listings' | 'about';

export default function ProfileScreen() {
  const { colors, spacing } = useTheme();
  const router = useRouter();
  const { profile: authProfile, signOut } = useAuthStore();
  const [activeTab, setActiveTab] = useState<Tab>('listings');

  const profile = getMockProfile('current_user') || authProfile;
  const myItems = useMemo(() => getMockItems({}).items.filter(i => i.seller_id === 'current_user'), []);

  const stats = useMemo(() => ({
    listings: myItems.length,
    sold: myItems.filter(i => i.status === 'sold').length,
  }), [myItems]);

  const TabBar = () => (
    <View style={{ flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: colors.border }}>
      {(['listings', 'about'] as Tab[]).map(tab => (
        <Pressable
          key={tab}
          onPress={() => setActiveTab(tab)}
          style={{
            flex: 1, paddingVertical: spacing.md, alignItems: 'center',
            borderBottomWidth: 2, borderBottomColor: activeTab === tab ? colors.primary : 'transparent',
          }}
          accessibilityLabel={tab}
          accessibilityRole="tab"
          accessibilityState={{ selected: activeTab === tab }}
        >
          <Text style={{
            fontSize: 14, fontWeight: '600', textTransform: 'capitalize',
            color: activeTab === tab ? colors.primary : colors.textSecondary,
          }}>
            {tab}
          </Text>
        </Pressable>
      ))}
    </View>
  );

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.bg }} showsVerticalScrollIndicator={false}>
      <View style={{ alignItems: 'center', paddingTop: 80, paddingBottom: spacing.xl, paddingHorizontal: spacing.lg }}>
        <Avatar name={profile?.full_name || profile?.name || 'You'} source={profile?.avatar_url ?? undefined} size={80} />
        <Text style={{ fontSize: 22, fontWeight: '700', color: colors.text, marginTop: spacing.md }}>
          {profile?.full_name || 'You'}
        </Text>
        {profile?.bio && (
          <Text style={{ fontSize: 14, color: colors.textSecondary, textAlign: 'center', marginTop: spacing.xs }}>
            {profile.bio}
          </Text>
        )}
        {profile?.location && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: spacing.xs }}>
            <Ionicons name="location-outline" size={14} color={colors.textTertiary} />
            <Text style={{ fontSize: 13, color: colors.textTertiary }}>{profile.location}</Text>
          </View>
        )}

        <View style={{
          flexDirection: 'row', gap: spacing.xxl, marginTop: spacing.xl,
          paddingVertical: spacing.md, paddingHorizontal: spacing.xxl,
          backgroundColor: colors.card, borderRadius: 12, borderWidth: 1, borderColor: colors.border,
        }}>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 20, fontWeight: '800', color: colors.text }}>{stats.listings}</Text>
            <Text style={{ fontSize: 12, color: colors.textSecondary }}>Listings</Text>
          </View>
          <View style={{ width: 1, backgroundColor: colors.border }} />
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 20, fontWeight: '800', color: colors.text }}>{stats.sold}</Text>
            <Text style={{ fontSize: 12, color: colors.textSecondary }}>Sold</Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.lg, width: '100%' }}>
          <Button title="Edit Profile" variant="secondary" size="md" style={{ flex: 1 }} />
          <Button title="Sign Out" variant="ghost" size="md" style={{ flex: 1 }} onPress={() => signOut()} />
        </View>
      </View>

      <TabBar />

      {activeTab === 'listings' ? (
        <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: 40 }}>
          {myItems.length === 0 ? (
            <Text style={{ textAlign: 'center', color: colors.textTertiary, paddingVertical: spacing.xxl }}>
              No listings yet
            </Text>
          ) : (
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
              {myItems.map(item => (
                <Pressable
                  key={item.id}
                  onPress={() => router.push(`/item/${item.id}`)}
                  style={{ width: '48%' }}
                >
                  <ItemCard item={item} onPress={() => router.push(`/item/${item.id}`)} />
                </Pressable>
              ))}
            </View>
          )}
        </View>
      ) : (
        <View style={{ padding: spacing.lg, paddingBottom: 40 }}>
          <Text style={{ fontSize: 14, color: colors.textSecondary, lineHeight: 22 }}>
            {profile?.bio || 'No bio yet.'}
          </Text>
          <Text style={{ fontSize: 13, color: colors.textTertiary, marginTop: spacing.md }}>
            Joined {profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : 'recently'}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}
