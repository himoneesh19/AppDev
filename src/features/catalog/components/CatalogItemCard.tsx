import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { type CatalogItem } from "../types";
import { useFavorites } from "../../favorites/FavoritesContext";

interface CatalogItemCardProps {
  item: CatalogItem;
  isCompact: boolean;
}

export function CatalogItemCard({ item, isCompact }: CatalogItemCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorited = isFavorite(item.id);

  const toggleFavorite = () => {
    if (favorited) {
      removeFavorite(item.id);
    } else {
      addFavorite(item);
    }
  };

  if (isCompact) {
    return (
      <View style={styles.compactCard}>
        <Image
          source={{ uri: item.image }}
          style={styles.compactImage}
          resizeMode="cover"
        />
        <View style={styles.compactDetails}>
          <View style={styles.compactHeader}>
            <Text style={styles.compactTitle} numberOfLines={1}>
              {item.title}
            </Text>
            <Pressable onPress={toggleFavorite} style={styles.favoriteButton}>
              <Ionicons
                name={favorited ? "heart" : "heart-outline"}
                size={18}
                color={favorited ? "#ef4444" : "#94a3b8"}
              />
            </Pressable>
          </View>
          <View style={styles.compactFooter}>
            <Text style={styles.compactPrice}>${item.price.toFixed(2)}</Text>
            <Text style={styles.compactDescription} numberOfLines={1}>
              {item.description}
            </Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: item.image }}
        style={styles.cardImage}
        resizeMode="cover"
      />
      <View style={styles.cardDetails}>
        <View style={styles.cardHeaderRow}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Pressable onPress={toggleFavorite} style={styles.favoriteButton}>
            <Ionicons
              name={favorited ? "heart" : "heart-outline"}
              size={22}
              color={favorited ? "#ef4444" : "#94a3b8"}
            />
          </Pressable>
        </View>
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
}

const styles = StyleSheet.create({
  // Regular Card Styles (Large View)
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
    width: 110,
    height: 110,
    backgroundColor: "#0f172a",
  },
  cardDetails: {
    flex: 1,
    padding: 12,
    justifyContent: "space-between",
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#f8fafc",
    flex: 1,
    marginRight: 8,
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

  // Compact Card Styles (List View)
  compactCard: {
    flexDirection: "row",
    backgroundColor: "#1e293b",
    borderRadius: 10,
    marginBottom: 8,
    padding: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },
  compactImage: {
    width: 50,
    height: 50,
    borderRadius: 6,
    backgroundColor: "#0f172a",
  },
  compactDetails: {
    flex: 1,
    marginLeft: 10,
    justifyContent: "center",
  },
  compactHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  compactTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#f8fafc",
    flex: 1,
    marginRight: 8,
  },
  compactFooter: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  compactPrice: {
    fontSize: 13,
    fontWeight: "700",
    color: "#818cf8",
    marginRight: 8,
  },
  compactDescription: {
    fontSize: 12,
    color: "#94a3b8",
    flex: 1,
  },

  // Shared
  favoriteButton: {
    padding: 4,
    justifyContent: "center",
    alignItems: "center",
  },
});
