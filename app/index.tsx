import { Link } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect } from "react";
import {
  ActivityIndicator,
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { MediaCard } from "../src/components/MediaCard";
import { useCustomFonts } from "../src/hooks/useCustomFonts";

// Prevent the native splash screen from auto-hiding before asset loading is complete
SplashScreen.preventAutoHideAsync().catch(() => {
  /* Ignore errors from double invocation */
});

interface FeedItem {
  id: string;
  title: string;
  description: string;
  localImage: any;
  remoteUrl: string;
}

const FEED_DATA: FeedItem[] = [
  {
    id: "1",
    title: "Retro Gaming Setup",
    description:
      "Immersive slate workstation with mechanical keyboard, matching peripherals, and high-refresh ambient display.",
    localImage: require("../assets/images/react-logo.png"),
    remoteUrl:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=60",
  },
  {
    id: "2",
    title: "Faulty Endpoint Demo",
    description:
      "Testing strict fallbacks and layouts with an intentionally broken image link to ensure UI resilience.",
    localImage: require("../assets/images/profile-photo.png"),
    remoteUrl: "https://invalid-image-domain.xyz/pic.jpg", // Broken URL
  },
  {
    id: "3",
    title: "Minimalist Workspace",
    description:
      "Clean aesthetic featuring monochrome accessories, natural lighting, and warm wooden desktop accents.",
    localImage: require("../assets/images/favicon.png"),
    remoteUrl:
      "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=600&auto=format&fit=crop&q=60",
  },
];

export default function MediaFeedScreen() {
  const { loaded, error } = useCustomFonts();

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync().catch(() => {
        /* Ignore errors */
      });
    }
  }, [loaded, error]);

  // Loading lifecycle blocker (locks main UI behind splash state)
  if (!loaded) {
    return (
      <View style={styles.splashContainer}>
        <StatusBar barStyle="light-content" backgroundColor="#0f172a" />
        <ActivityIndicator size="large" color="#6366f1" />
        <Text style={styles.splashText}>Loading Custom Typography...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
        <StatusBar barStyle="light-content" backgroundColor="#0f172a" />

        <Text
          style={{
            fontSize: 18,
            color: "green",
            fontWeight: "bold",
            textAlign: "center",
            marginVertical: 10,
          }}
        >
          🚀 EAS Update Live Test (Day 14)
        </Text>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTitleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.headerTitle}>Media Stream</Text>
              <Text style={styles.headerSubtitle}>
                React Native Internship Training - Day 10
              </Text>
            </View>
            <Link href="/debug-lab" asChild>
              <TouchableOpacity style={styles.debugButton} activeOpacity={0.8}>
                <Text style={styles.debugButtonText}>Debug Lab 🧪</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>

        {/* FlatList Feed */}
        <FlatList
          data={FEED_DATA}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <MediaCard
              title={item.title}
              description={item.description}
              localImage={item.localImage}
              remoteUrl={item.remoteUrl}
            />
          )}
          contentContainerStyle={styles.feedContent}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0f172a", // Slate 900 base
  },
  splashContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0f172a",
    gap: 16,
  },
  splashText: {
    color: "#94a3b8",
    fontSize: 16,
    fontWeight: "600",
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#1e293b",
  },
  headerTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  debugButton: {
    backgroundColor: "#6366f1", // Indigo 500
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  debugButtonText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
  },
  headerTitle: {
    fontFamily: "Inter-Bold",
    fontSize: 28,
    color: "#f8fafc",
  },
  headerSubtitle: {
    fontFamily: "Inter-Regular",
    fontSize: 14,
    color: "#6366f1",
    marginTop: 4,
  },
  feedContent: {
    padding: 20,
    paddingBottom: 40,
  },
});
