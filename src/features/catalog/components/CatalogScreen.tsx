import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { fetchCatalogItems } from "../api";
import { type CatalogItem } from "../types";
import { CatalogItemCard } from "./CatalogItemCard";
import { useFavorites } from "../../favorites/FavoritesContext";
import { FavoritesCountBadge } from "../../favorites/components/FavoritesCountBadge";

export function CatalogScreen() {
  const [items, setItems] = useState<CatalogItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<CatalogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchPhrase, setSearchPhrase] = useState("");

  const { isCompactLayout, setIsCompactLayout } = useFavorites();

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCatalogItems();
      setItems(data);
      setFilteredItems(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to connect to catalog service"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCatalog();
  }, [loadCatalog]);

  // Handle local searching logic
  useEffect(() => {
    if (searchPhrase.trim() === "") {
      setFilteredItems(items);
    } else {
      const query = searchPhrase.toLowerCase();
      const filtered = items.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
      );
      setFilteredItems(filtered);
    }
  }, [searchPhrase, items]);

  const renderItem = useCallback(
    ({ item }: { item: CatalogItem }) => (
      <CatalogItemCard item={item} isCompact={isCompactLayout} />
    ),
    [isCompactLayout]
  );

  return (
    <View style={styles.container}>
      {/* Header Layout */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>Remote Catalog</Text>
          <Text style={styles.headerSubtitle}>Discover curated items instantly.</Text>
        </View>

        <View style={styles.headerRight}>
          {/* Favorites Count Badge */}
          <FavoritesCountBadge />

          {/* Layout Toggle Button */}
          <Pressable
            style={styles.headerIconButton}
            onPress={() => setIsCompactLayout(!isCompactLayout)}
            accessibilityLabel="Toggle Layout"
          >
            <Ionicons
              name={isCompactLayout ? "grid-outline" : "list-outline"}
              size={20}
              color="#e2e8f0"
            />
          </Pressable>

          {/* Settings Button */}
          <Link href="/settings" asChild>
            <Pressable style={styles.headerIconButton} accessibilityLabel="Settings">
              <Ionicons name="settings-outline" size={20} color="#e2e8f0" />
            </Pressable>
          </Link>
        </View>
      </View>

      {/* Navigation Shortcuts */}
      <View style={styles.shortcutRow}>
        <Link href="/people" asChild>
          <Pressable style={[styles.shortcutButton, { marginRight: 8 }]}>
            <Ionicons name="people-outline" size={14} color="#818cf8" style={{ marginRight: 4 }} />
            <Text style={styles.shortcutButtonText}>Team Directory</Text>
          </Pressable>
        </Link>

        <Link href={"/(protected)/dashboard" as any} asChild>
          <Pressable style={styles.shortcutButton}>
            <Ionicons name="shield-checkmark-outline" size={14} color="#34d399" style={{ marginRight: 4 }} />
            <Text style={[styles.shortcutButtonText, { color: '#34d399' }]}>Dashboard</Text>
          </Pressable>
        </Link>
      </View>

      {/* Search Input */}
      {(!loading || items.length > 0) && !error && (
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={18} color="#94a3b8" style={styles.searchIcon} />
          <TextInput
            value={searchPhrase}
            onChangeText={setSearchPhrase}
            placeholder="Search catalog by title..."
            placeholderTextColor="#94a3b8"
            style={styles.searchInput}
            clearButtonMode="while-editing"
          />
        </View>
      )}

      {/* Main List / Loader View */}
      {loading && items.length === 0 ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#6366f1" />
          <Text style={styles.loadingText}>Fetching catalog items...</Text>
        </View>
      ) : error && items.length === 0 ? (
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
        <FlatList
          data={filteredItems}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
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
                {`We couldn't find matches for "${searchPhrase}".`}
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
    backgroundColor: "#0f172a", // Slate-900 matches app theme
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  headerLeft: {
    flex: 1,
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#f8fafc",
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    marginTop: 2,
    fontSize: 13,
    color: "#94a3b8",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerIconButton: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: "#1e293b",
    borderWidth: 1,
    borderColor: "#334155",
    justifyContent: "center",
    alignItems: "center",
  },
  shortcutRow: {
    flexDirection: "row",
    marginBottom: 14,
  },
  shortcutButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e293b",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#334155",
  },
  shortcutButtonText: {
    color: "#818cf8",
    fontSize: 12,
    fontWeight: "600",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e293b",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#334155",
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 14,
    color: "#f8fafc",
  },
  listContent: {
    paddingBottom: 24,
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
  },
});
