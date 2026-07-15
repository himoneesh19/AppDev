import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFavorites } from "../FavoritesContext";

export function FavoritesCountBadge() {
  const { favorites } = useFavorites();
  const count = favorites.length;

  if (count === 0) return null;

  return (
    <View style={styles.badgeContainer}>
      <Ionicons name="heart" size={14} color="#ef4444" style={styles.icon} />
      <Text style={styles.badgeText}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badgeContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fee2e2", // light red-50
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#fecaca", // red-200
  },
  icon: {
    marginRight: 4,
  },
  badgeText: {
    color: "#b91c1c", // red-700
    fontSize: 12,
    fontWeight: "700",
  },
});
