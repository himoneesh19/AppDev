import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NotFoundScreen from '../+not-found';
import CustomBackButton from '../../src/components/CustomBackButton';
import { directoryData } from '../../src/data/directoryData';

export default function PersonDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const isNumericId = typeof id === 'string' && /^\d+$/.test(id);

  if (!isNumericId) {
    return <NotFoundScreen />;
  }

  const person = directoryData.find((item) => item.id === Number(id));

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.container}>
        <CustomBackButton />

        {person ? (
          <View style={styles.card}>
            <Text style={styles.title}>{person.name}</Text>
            <Text style={styles.role}>{person.role}</Text>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{person.email}</Text>
            <Text style={styles.label}>User ID</Text>
            <Text style={styles.value}>{person.id}</Text>
          </View>
        ) : (
          <Text style={styles.fallback}>Person could not be found.</Text>
        )}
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
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
  },
  role: {
    marginTop: 6,
    fontSize: 16,
    color: '#2563eb',
    marginBottom: 16,
  },
  label: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
  },
  value: {
    marginTop: 4,
    fontSize: 15,
    color: '#0f172a',
  },
  fallback: {
    fontSize: 16,
    color: '#dc2626',
    marginTop: 12,
  },
});
