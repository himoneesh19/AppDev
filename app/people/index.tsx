import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { directoryData } from '../../src/data/directoryData';

export default function PeopleDirectoryScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <View style={styles.container}>
        <Text style={styles.title}>Team Directory</Text>
        <Text style={styles.subtitle}>Browse the people that make up the current sprint.</Text>

        {directoryData.map((person) => (
          <Link
            key={person.id}
            href={{ pathname: '/people/[id]', params: { id: String(person.id) } }}
            asChild
          >
            <View style={styles.card}>
              <Text style={styles.name}>{person.name}</Text>
              <Text style={styles.role}>{person.role}</Text>
              <Text style={styles.email}>{person.email}</Text>
            </View>
          </Link>
        ))}

        <Link href="/settings" style={styles.settingsLink}>
          Open settings
        </Link>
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
    paddingVertical: 16,
    backgroundColor: '#f8fafc',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  role: {
    marginTop: 4,
    fontSize: 14,
    color: '#2563eb',
  },
  email: {
    marginTop: 4,
    fontSize: 13,
    color: '#64748b',
  },
  settingsLink: {
    marginTop: 8,
    color: '#2563eb',
    fontWeight: '600',
  },
  dashboardLink: {
    marginTop: 8,
    color: '#0f766e',
    fontWeight: '600',
  },
});
