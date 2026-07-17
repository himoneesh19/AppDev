import React, { useState } from "react";
import { StyleSheet, View, Text, Pressable, ActivityIndicator } from "react-native";
import { Image } from "expo-image";

interface MediaCardProps {
  title: string;
  description: string;
  localImage: number | string | { uri: string };
  remoteUrl: string;
  onPress?: () => void;
}

export function MediaCard({ title, description, localImage, remoteUrl, onPress }: MediaCardProps) {
  const [remoteLoading, setRemoteLoading] = useState(true);
  const [remoteError, setRemoteError] = useState(false);

  return (
    <Pressable
      style={({ pressed }) => [styles.cardContainer, pressed && styles.cardPressed]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title} card`}
    >
      {/* Title & Description */}
      <View style={styles.textContainer}>
        <Text style={styles.titleText}>{title}</Text>
        <Text style={styles.descriptionText}>{description}</Text>
      </View>

      {/* Media Row / Grid */}
      <View style={styles.mediaContainer}>
        {/* Local Image */}
        <View style={styles.mediaWrapper}>
          <Text style={styles.mediaLabel}>Local Asset</Text>
          <Image
            source={localImage}
            style={styles.image}
            contentFit="cover"
            transition={300}
          />
        </View>

        {/* Remote Image */}
        <View style={styles.mediaWrapper}>
          <Text style={styles.mediaLabel}>Remote Media</Text>
          
          {remoteError ? (
            <View style={[styles.image, styles.errorContainer]}>
              <Text style={styles.errorIcon}>⚠️</Text>
              <Text style={styles.errorText}>Failed to load image</Text>
            </View>
          ) : (
            <View style={styles.imageWrapper}>
              <Image
                source={{ uri: remoteUrl }}
                style={styles.image}
                contentFit="cover"
                transition={300}
                onLoadStart={() => setRemoteLoading(true)}
                onLoad={() => setRemoteLoading(false)}
                onError={() => {
                  setRemoteLoading(false);
                  setRemoteError(true);
                }}
              />
              {remoteLoading && (
                <View style={styles.skeletonContainer}>
                  <ActivityIndicator size="small" color="#6366f1" />
                  <Text style={styles.loadingText}>Streaming...</Text>
                </View>
              )}
            </View>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: "#1e293b", // Slate 800
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#334155", // Slate 700
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  textContainer: {
    marginBottom: 16,
  },
  titleText: {
    fontFamily: "Inter-Bold",
    fontSize: 18,
    color: "#f8fafc",
    marginBottom: 6,
  },
  descriptionText: {
    fontFamily: "Inter-Regular",
    fontSize: 14,
    color: "#94a3b8",
    lineHeight: 20,
  },
  mediaContainer: {
    flexDirection: "row",
    gap: 12,
  },
  mediaWrapper: {
    flex: 1,
  },
  mediaLabel: {
    fontFamily: "Inter-Bold",
    fontSize: 12,
    color: "#6366f1", // Indigo 500
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  imageWrapper: {
    position: "relative",
    width: "100%",
    height: 120,
    borderRadius: 8,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 120,
    borderRadius: 8,
    backgroundColor: "#0f172a", // Slate 900
  },
  skeletonContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#334155", // Slate 700
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    gap: 6,
  },
  loadingText: {
    fontFamily: "Inter-Regular",
    fontSize: 10,
    color: "#94a3b8",
  },
  errorContainer: {
    backgroundColor: "#450a0a", // Dark red
    borderColor: "#991b1b",
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 8,
  },
  errorIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  errorText: {
    fontFamily: "Inter-Regular",
    fontSize: 10,
    color: "#fca5a5",
    textAlign: "center",
  },
});
