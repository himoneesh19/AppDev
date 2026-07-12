import { Link } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
    useWindowDimensions,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { MetricCard } from '../src/components/MetricCard';

type BranchKey = 'loading' | 'empty' | 'error';

type ActivityItem = {
  id: string;
  title: string;
  description: string;
  timeLabel: string;
};

const recentActivities: ActivityItem[] = [
  {
    id: '1',
    title: 'Deployment completed',
    description:
      'The latest release was published successfully and all checks passed for the staging environment.',
    timeLabel: '10 min ago',
  },
  {
    id: '2',
    title: 'Support follow-up',
    description:
      'A new customer escalation was routed to the product team with a detailed summary and suggested next steps.',
    timeLabel: '1 hour ago',
  },
  {
    id: '3',
    title: 'Performance review',
    description:
      'The dashboard load time was reviewed again, and a small optimization plan was proposed for the next sprint.',
    timeLabel: 'Today',
  },
];

export default function DashboardScreen() {
  const { width } = useWindowDimensions();
  const isWide = width > 600;

  const [isLoading, setIsLoading] = useState(false);
  const [isEmpty, setIsEmpty] = useState(false);
  const [isError, setIsError] = useState(false);

  const toggleBranch = (branch: BranchKey) => {
    if (branch === 'loading') {
      if (isLoading) {
        setIsLoading(false);
      } else {
        setIsLoading(true);
        setIsEmpty(false);
        setIsError(false);
      }
      return;
    }

    if (branch === 'empty') {
      if (isEmpty) {
        setIsEmpty(false);
      } else {
        setIsEmpty(true);
        setIsLoading(false);
        setIsError(false);
      }
      return;
    }

    if (isError) {
      setIsError(false);
    } else {
      setIsError(true);
      setIsLoading(false);
      setIsEmpty(false);
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <View style={styles.centeredState}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.stateMessage}>Loading your dashboard insights...</Text>
        </View>
      );
    }

    if (isError) {
      return (
        <View style={styles.statePanel}>
          <Text style={styles.stateTitle}>We hit a snag</Text>
          <Text style={styles.stateMessage}>
            Your data could not be refreshed right now. Please retry when the connection is stable.
          </Text>
          <Pressable style={styles.retryButton} onPress={() => setIsError(false)}>
            <Text style={styles.retryButtonText}>Retry</Text>
          </Pressable>
        </View>
      );
    }

    if (isEmpty) {
      return (
        <View style={styles.statePanel}>
          <Text style={styles.stateTitle}>No data available</Text>
          <Text style={styles.stateMessage}>
            Activity and metrics will appear here once the next update is ready.
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.happyPath}>
        <View style={[styles.metricBlock, isWide ? styles.metricBlockWide : styles.metricBlockStack]}>
          <MetricCard
            title="Revenue"
            value="$84.2K"
            changeText="+12.4%"
            isPositive
          />
          <MetricCard
            title="Active Users"
            value={1280}
            changeText="-3.2%"
            isPositive={false}
          />
        </View>

        <View style={styles.activitySection}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <ScrollView
            style={styles.activityScroll}
            contentContainerStyle={styles.activityList}
            showsVerticalScrollIndicator={false}
          >
            {recentActivities.map((item) => (
              <View key={item.id} style={styles.activityItem}>
                <View style={styles.activityHeader}>
                  <Text style={styles.activityTitle}>{item.title}</Text>
                  <Text style={styles.activityTime}>{item.timeLabel}</Text>
                </View>
                <Text style={styles.activityDescription}>{item.description}</Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Operations Dashboard v2</Text>
            <Text style={styles.headerSubtitle}>Interactive state-testing UI with responsive metrics.</Text>
          </View>

          <View style={styles.toggleRow}>
            <Pressable
              style={[styles.toggleButton, isLoading && styles.toggleButtonActive]}
              onPress={() => toggleBranch('loading')}
            >
              <Text style={styles.toggleButtonText}>Loading</Text>
            </Pressable>
            <Pressable
              style={[styles.toggleButton, isEmpty && styles.toggleButtonActive]}
              onPress={() => toggleBranch('empty')}
            >
              <Text style={styles.toggleButtonText}>Empty</Text>
            </Pressable>
            <Pressable
              style={[styles.toggleButton, isError && styles.toggleButtonActive]}
              onPress={() => toggleBranch('error')}
            >
              <Text style={styles.toggleButtonText}>Error</Text>
            </Pressable>
          </View>

          <Link href="/people" style={styles.directoryLink}>
            Open Mini Directory
          </Link>

          {renderContent()}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  container: {
    flex: 1,
    minHeight: 0,
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#f8fafc',
  },
  header: {
    marginBottom: 12,
  },
  headerTitle: {
    color: '#0f172a',
    fontSize: 24,
    fontWeight: '700',
  },
  headerSubtitle: {
    marginTop: 4,
    color: '#64748b',
    fontSize: 14,
  },
  toggleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  toggleButton: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
    marginBottom: 8,
    backgroundColor: '#ffffff',
  },
  toggleButtonActive: {
    backgroundColor: '#dbeafe',
    borderColor: '#60a5fa',
  },
  toggleButtonText: {
    color: '#1e293b',
    fontWeight: '600',
  },
  directoryLink: {
    color: '#2563eb',
    fontWeight: '700',
    marginBottom: 16,
  },
  happyPath: {
    flex: 1,
    minHeight: 0,
  },
  metricBlock: {
    flexDirection: 'column',
    marginBottom: 16,
    gap: 12,
  },
  metricBlockWide: {
    flexDirection: 'row',
  },
  metricBlockStack: {
    flexDirection: 'column',
  },
  activitySection: {
    flex: 1,
    minHeight: 0,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 16,
    padding: 16,
    backgroundColor: '#ffffff',
  },
  sectionTitle: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  activityScroll: {
    flex: 1,
    minHeight: 0,
  },
  activityList: {
    flexGrow: 1,
    paddingBottom: 8,
  },
  activityItem: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#f8fafc',
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    marginBottom: 6,
  },
  activityTitle: {
    color: '#0f172a',
    fontWeight: '600',
    flexShrink: 1,
    marginRight: 8,
  },
  activityTime: {
    color: '#64748b',
    fontSize: 12,
    flexShrink: 0,
    marginTop: 2,
  },
  activityDescription: {
    color: '#475569',
    fontSize: 13,
    lineHeight: 18,
    flexShrink: 1,
  },
  centeredState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  statePanel: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 16,
    padding: 24,
    backgroundColor: '#ffffff',
  },
  stateTitle: {
    color: '#0f172a',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  stateMessage: {
    color: '#475569',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 12,
  },
  retryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#2563eb',
  },
  retryButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
});
