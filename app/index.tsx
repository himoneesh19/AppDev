import { Link } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
    ActivityIndicator,
    FlatList,
    Image,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { fetchCatalogItems, type CatalogItem } from "../src/services/api";

export default function RemoteCatalogScreen() {
  const [items, setItems] = useState<CatalogItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<CatalogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchPhrase, setSearchPhrase] = useState("");

  // Clean fetch logic separated from UI component logic
  const loadCatalog = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCatalogItems();
      setItems(data);
      setFilteredItems(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to connect to catalog service",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  // Synchronize local filtered state with searchPhrase input changes
  useEffect(() => {
    if (searchPhrase.trim() === "") {
      setFilteredItems(items);
    } else {
      const query = searchPhrase.toLowerCase();
      const filtered = items.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query),
      );
      setFilteredItems(filtered);
    }
  }, [searchPhrase, items]);

  // Performance-optimized list item renderer to prevent memory pressure on 8GB devices
  const renderCatalogItem = useCallback(({ item }: { item: CatalogItem }) => {
    return (
      <View style={styles.card}>
        <Image
          source={{ uri: item.image }}
          style={styles.cardImage}
          resizeMode="cover"
        />
        <View style={styles.cardDetails}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.cardDescription} numberOfLines={2}>
            {item.description}
          </Text>
          <View style={styles.cardFooter}>
            <Text style={styles.cardPrice}>${item.price.toFixed(2)}</Text>
            <Pressable style={styles.buyButton}>
              <Text style={styles.buyButtonText}>View Details</Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          {/* Header Layout */}
          <View style={styles.header}>
            <View>
              <Text style={styles.headerTitle}>Remote Catalog</Text>
              <Text style={styles.headerSubtitle}>
                Discover curated items instantly.
              </Text>
            </View>
            <Link href="/settings" asChild>
              <Pressable style={styles.settingsButton}>
                <Text style={styles.settingsButtonText}>Settings</Text>
              </Pressable>
            </Link>
          </View>

          {/* Search bar (only show when not in an error/loading state with no data) */}
          {(!loading || items.length > 0) && !error && (
            <View style={styles.searchContainer}>
              <TextInput
                value={searchPhrase}
                onChangeText={setSearchPhrase}
                placeholder="Search catalog by title or description..."
                placeholderTextColor="#94a3b8"
                style={styles.searchInput}
                clearButtonMode="while-editing"
              />
            </View>
          )}

          {/* Loading View */}
          {loading && items.length === 0 ? (
            <View style={styles.centerContainer}>
              <ActivityIndicator size="large" color="#6366f1" />
              <Text style={styles.loadingText}>Fetching catalog items...</Text>
            </View>
          ) : error && items.length === 0 ? (
            /* Error & Retry View */
            <View style={styles.centerContainer}>
              <View style={styles.errorIconContainer}>
                <Text style={styles.errorEmoji}>⚠️</Text>
              </View>
              <Text style={styles.errorTitle}>Connection Failed</Text>
              <Text style={styles.errorMessage}>{error}</Text>
              <Pressable style={styles.retryButton} onPress={loadCatalog}>
                <Text style={styles.retryButtonText}>Try Again</Text>
              </Pressable>
            </View>
          ) : (
            /* Catalog List with RAM safety configurations */
            <FlatList
              data={filteredItems}
              keyExtractor={(item) => item.id}
              renderItem={renderCatalogItem}
              initialNumToRender={8}
              maxToRenderPerBatch={10}
              windowSize={5}
              removeClippedSubviews={true}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.listContent}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyEmoji}>🔍</Text>
                  <Text style={styles.emptyTitle}>No Items Found</Text>
                  <Text style={styles.emptyMessage}>
                    {`We couldn't find matches for "${searchPhrase}". Try adjusting your terms.`}
                  </Text>
                </View>
              }
            />
          )}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0f172a", // Vibrant slate-900 base color
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#f8fafc",
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    marginTop: 2,
    fontSize: 14,
    color: "#94a3b8",
  },
  settingsButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "#1e293b",
    borderWidth: 1,
    borderColor: "#334155",
  },
  settingsButtonText: {
    color: "#e2e8f0",
    fontSize: 13,
    fontWeight: "600",
  },
  searchContainer: {
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: "#1e293b",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: "#f8fafc",
    borderWidth: 1,
    borderColor: "#334155",
  },
  listContent: {
    paddingBottom: 24,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#1e293b",
    borderRadius: 16,
    marginBottom: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#334155",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  cardImage: {
    width: 100,
    height: 100,
    backgroundColor: "#0f172a",
  },
  cardDetails: {
    flex: 1,
    padding: 12,
    justifyContent: "space-between",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#f8fafc",
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 13,
    color: "#94a3b8",
    lineHeight: 18,
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardPrice: {
    fontSize: 16,
    fontWeight: "800",
    color: "#818cf8",
  },
  buyButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "#4f46e5",
    borderRadius: 8,
  },
  buyButtonText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "700",
  },
  centerContainer: {
    flex: 0.7,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  loadingText: {
    marginTop: 14,
    color: "#94a3b8",
    fontSize: 15,
  },
  errorIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#7f1d1d",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#b91c1c",
  },
  errorEmoji: {
    fontSize: 26,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#f8fafc",
    marginBottom: 6,
  },
  errorMessage: {
    fontSize: 14,
    color: "#cbd5e1",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 20,
  },
  retryButton: {
    paddingHorizontal: 22,
    paddingVertical: 12,
    backgroundColor: "#ef4444",
    borderRadius: 999,
    shadowColor: "#ef4444",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  retryButtonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 14,
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyEmoji: {
    fontSize: 36,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#f8fafc",
    marginBottom: 6,
  },
  emptyMessage: {
    fontSize: 14,
    color: "#94a3b8",
    textAlign: "center",
    lineHeight: 20,
    paddingHorizontal: 20,
  },
});
