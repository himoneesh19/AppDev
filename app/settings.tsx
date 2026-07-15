import React from 'react';
import { StyleSheet, Text, View, Pressable, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import CustomBackButton from '../src/components/CustomBackButton';
import { useFavorites } from '../src/features/favorites/FavoritesContext';

export default function SettingsScreen() {
  const { favorites, isCompactLayout, setIsCompactLayout } = useFavorites();

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.container}>
        <CustomBackButton />
        
        <Text style={styles.title}>Settings</Text>
        
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>App Preferences</Text>
          
          <View style={styles.settingRow}>
            <View>
              <Text style={styles.settingLabel}>Compact List Layout</Text>
              <Text style={styles.settingSublabel}>Show small list items in the catalog</Text>
            </View>
            <Switch
              value={isCompactLayout}
              onValueChange={setIsCompactLayout}
              trackColor={{ false: '#cbd5e1', true: '#818cf8' }}
              thumbColor={isCompactLayout ? '#4f46e5' : '#f4f3f4'}
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>User Stats</Text>
          
          <View style={styles.statRow}>
            <View style={styles.statLeft}>
              <Ionicons name="heart" size={20} color="#ef4444" />
              <Text style={styles.statLabel}>Total Favorites</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{favorites.length}</Text>
            </View>
          </View>
        </View>

        <Link href="/" asChild>
          <Pressable style={styles.dashboardButton}>
            <Text style={styles.dashboardButtonText}>Back to Catalog</Text>
          </Pressable>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#0f172a',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#f8fafc',
    marginBottom: 20,
    marginTop: 10,
  },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#94a3b8',
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f8fafc',
  },
  settingSublabel: {
    fontSize: 13,
    color: '#94a3b8',
    marginTop: 2,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f8fafc',
  },
  badge: {
    backgroundColor: '#fee2e2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    color: '#b91c1c',
    fontSize: 14,
    fontWeight: '700',
  },
  dashboardButton: {
    marginTop: 10,
    backgroundColor: '#4f46e5',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  dashboardButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});
