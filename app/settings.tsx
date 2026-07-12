import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomBackButton from '../src/components/CustomBackButton';

export default function SettingsScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.container}>
        <CustomBackButton />
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.description}>
          This file-based Expo Router sandbox is active and ready for more screens.
        </Text>
        <Link href="/" style={styles.dashboardLink}>
          Open Operations Dashboard
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 22,
  },
  dashboardLink: {
    marginTop: 12,
    color: '#0f766e',
    fontWeight: '600',
  },
});
