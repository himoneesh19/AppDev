import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ErrorBoundary } from '../src/components/ErrorBoundary';
import { Image } from 'expo-image';

// Subcomponent designed to throw a JS rendering error on demand
const CrashyComponent = ({ shouldCrash }: { shouldCrash: boolean }) => {
  if (shouldCrash) {
    const obj: any = undefined;
    return <Text>{obj.nonExistentProperty.invalidField}</Text>;
  }
  return (
    <View style={styles.cardContent}>
      <Text style={styles.cardText}>
        Status: Running normally. Click the button above to inject a rendering crash.
      </Text>
    </View>
  );
};

export default function DebugLabScreen() {
  // Scenario 1: JS Render Error States
  const [shouldCrash, setShouldCrash] = useState(false);

  // Scenario 2: Network Request States
  const [networkLoading, setNetworkLoading] = useState(false);
  const [networkError, setNetworkError] = useState<string | null>(null);
  const [networkStatus, setNetworkStatus] = useState<number | null>(null);

  // Scenario 4: Bad Import / Asset Handling State
  const [showBrokenAsset, setShowBrokenAsset] = useState(false);

  // Scenario 2 Handler
  const triggerNetworkRequest = async () => {
    setNetworkLoading(true);
    setNetworkError(null);
    setNetworkStatus(null);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/invalid-endpoint-404');
      setNetworkStatus(response.status);
      if (!response.ok) {
        throw new Error(`HTTP Error Status: ${response.status} - Endpoint not found`);
      }
    } catch (err: any) {
      setNetworkError(err.message || 'An unknown network error occurred');
    } finally {
      setNetworkLoading(false);
    }
  };

  // Scenario 3 Handler
  const triggerEnvCheck = () => {
    const apiUrl = process.env.EXPO_PUBLIC_API_URL;
    if (!apiUrl) {
      Alert.alert(
        'Environment Check Failed',
        'EXPO_PUBLIC_API_URL is missing or undefined in the current environment configuration.',
        [{ text: 'Dismiss', style: 'destructive' }]
      );
    } else {
      Alert.alert(
        'Environment Check Success',
        `EXPO_PUBLIC_API_URL is present and set to: \n\n${apiUrl}`,
        [{ text: 'OK', style: 'default' }]
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Debug Lab</Text>
          <Text style={styles.headerSubtitle}>
            Controlled Testing Workspace & Diagnostics
          </Text>
        </View>

        {/* Scenario 1: JS Render Error Boundary */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardBadge}>Scenario 1</Text>
            <Text style={styles.cardTitle}>JS Render Error (Error Boundary)</Text>
          </View>
          <Text style={styles.cardDescription}>
            Forces a Javascript execution crash (reads properties of undefined) wrapped in a custom reusable React Error Boundary.
          </Text>
          
          <View style={styles.boundaryWrapper}>
            <ErrorBoundary>
              <CrashyComponent shouldCrash={shouldCrash} />
              {shouldCrash && (
                <TouchableOpacity
                  style={[styles.actionButton, styles.resetButton]}
                  onPress={() => setShouldCrash(false)}
                >
                  <Text style={styles.actionButtonText}>Reset Crash State</Text>
                </TouchableOpacity>
              )}
            </ErrorBoundary>
          </View>

          {!shouldCrash && (
            <TouchableOpacity
              style={[styles.actionButton, styles.dangerButton]}
              onPress={() => setShouldCrash(true)}
              accessibilityRole="button"
            >
              <Text style={styles.actionButtonText}>Trigger JS Render Error</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Scenario 2: Failed Network Request */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardBadge}>Scenario 2</Text>
            <Text style={styles.cardTitle}>Failed Network Request</Text>
          </View>
          <Text style={styles.cardDescription}>
            Fetches from a non-existent endpoint and handles the error gracefully via an inline warning banner instead of crashing the view.
          </Text>

          {networkLoading && (
            <View style={styles.loadingWrapper}>
              <ActivityIndicator size="small" color="#6366f1" />
              <Text style={styles.loadingText}>Fetching endpoint...</Text>
            </View>
          )}

          {networkError && (
            <View style={styles.errorBanner}>
              <Text style={styles.errorBannerTitle}>⚠️ Network Fetch Failed</Text>
              <Text style={styles.errorBannerText}>{networkError}</Text>
              {networkStatus && (
                <Text style={styles.errorBannerStatus}>HTTP Status Code: {networkStatus}</Text>
              )}
            </View>
          )}

          <TouchableOpacity
            style={styles.actionButton}
            onPress={triggerNetworkRequest}
            disabled={networkLoading}
            accessibilityRole="button"
          >
            <Text style={styles.actionButtonText}>
              {networkLoading ? 'Fetching...' : 'Trigger Failed Network Request'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Scenario 3: Environment Variable Check */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardBadge}>Scenario 3</Text>
            <Text style={styles.cardTitle}>Environment Variable Check</Text>
          </View>
          <Text style={styles.cardDescription}>
            Checks for the presence of the `EXPO_PUBLIC_API_URL` environment variable and displays an alert indicating status.
          </Text>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={triggerEnvCheck}
            accessibilityRole="button"
          >
            <Text style={styles.actionButtonText}>Check Environment Variable</Text>
          </TouchableOpacity>
        </View>

        {/* Scenario 4: Bad Import / Asset Handling Check */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardBadge}>Scenario 4</Text>
            <Text style={styles.cardTitle}>Asset Error Handling</Text>
          </View>
          <Text style={styles.cardDescription}>
            Demonstrates handling broken assets/media URLs gracefully using image fallback states rather than breaking layouts.
          </Text>

          {showBrokenAsset && (
            <View style={styles.assetContainer}>
              <Image
                source={{ uri: 'https://invalid-domain-xyz.abc/missing-photo.png' }}
                style={styles.previewImage}
                placeholder={require('../assets/images/react-logo.png')}
                placeholderContentFit="contain"
                contentFit="cover"
                transition={200}
              />
              <View style={styles.assetFallbackNotice}>
                <Text style={styles.fallbackNoticeText}>
                  ℹ️ The requested remote asset failed to load. A local placeholder logo is displayed automatically as fallback.
                </Text>
              </View>
            </View>
          )}

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setShowBrokenAsset(!showBrokenAsset)}
            accessibilityRole="button"
          >
            <Text style={styles.actionButtonText}>
              {showBrokenAsset ? 'Hide Asset Demo' : 'Demonstrate Asset Fallback'}
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f172a', // Slate 900
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontFamily: 'System',
    fontSize: 28,
    fontWeight: 'bold',
    color: '#f8fafc',
  },
  headerSubtitle: {
    fontFamily: 'System',
    fontSize: 14,
    color: '#6366f1',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#1e293b', // Slate 800
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#334155',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  cardBadge: {
    backgroundColor: '#312e81',
    color: '#a5b4fc',
    fontSize: 11,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    textTransform: 'uppercase',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#f1f5f9',
    flex: 1,
  },
  cardDescription: {
    fontSize: 13,
    color: '#94a3b8',
    marginBottom: 16,
    lineHeight: 18,
  },
  cardContent: {
    backgroundColor: '#0f172a',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#334155',
  },
  cardText: {
    color: '#cbd5e1',
    fontSize: 12,
    lineHeight: 16,
  },
  boundaryWrapper: {
    marginBottom: 12,
    borderRadius: 8,
    overflow: 'hidden',
  },
  actionButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  dangerButton: {
    backgroundColor: '#dc2626',
  },
  resetButton: {
    backgroundColor: '#475569',
    marginTop: 8,
  },
  loadingWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
    justifyContent: 'center',
  },
  loadingText: {
    color: '#94a3b8',
    fontSize: 13,
  },
  errorBanner: {
    backgroundColor: '#450a0a',
    borderColor: '#dc2626',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  errorBannerTitle: {
    color: '#fca5a5',
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 4,
  },
  errorBannerText: {
    color: '#fecaca',
    fontSize: 12,
  },
  errorBannerStatus: {
    color: '#f87171',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 6,
  },
  assetContainer: {
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
    width: '100%',
  },
  previewImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#334155',
  },
  assetFallbackNotice: {
    backgroundColor: '#1e293b',
    borderColor: '#475569',
    borderWidth: 1,
    borderRadius: 6,
    padding: 8,
    width: '100%',
  },
  fallbackNoticeText: {
    color: '#cbd5e1',
    fontSize: 12,
    lineHeight: 16,
  },
});
