import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
// Fixed Deprecation: Importing from the correct modern package
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function Day1Dashboard() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          {/* Header Section */}
          <Text style={styles.title}>🚀 Production Prep Dashboard</Text>
          <Text style={styles.subtitle}>Day 1 Mini-Project Deliverable</Text>

          <View style={styles.divider} />

          {/* Profile Info Section */}
          <View style={styles.row}>
            <Text style={styles.label}>Developer Name:</Text>
            <Text style={styles.value}>Himoneesh Sharma</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Target Platform:</Text>
            <Text style={styles.valueTag}>Android / Physical Device</Text>
          </View>

          <View style={styles.divider} />

          {/* Checklist Status Section */}
          <Text style={styles.sectionHeader}>Environment Verification</Text>

          <View style={styles.statusRow}>
            <Text style={styles.statusIcon}>✅</Text>
            <Text style={styles.statusText}>Node.js LTS Installed</Text>
          </View>

          <View style={styles.statusRow}>
            <Text style={styles.statusIcon}>✅</Text>
            <Text style={styles.statusText}>Expo Bundler Active</Text>
          </View>

          <View style={styles.statusRow}>
            <Text style={styles.statusIcon}>✅</Text>
            <Text style={styles.statusText}>Physical Phone Connected (Expo Go)</Text>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 360,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a1f2c',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#e2e8f0',
    marginVertical: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748b',
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
  },
  valueTag: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2563eb',
    backgroundColor: '#eff6ff',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    overflow: 'hidden',
  },
  sectionHeader: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 12,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  statusIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#334155',
  },
});