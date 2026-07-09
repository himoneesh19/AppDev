import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export interface MetricCardProps {
  title: string;
  value: string | number;
  changeText: string;
  isPositive: boolean;
}

export const MetricCard = ({ title, value, changeText, isPositive }: MetricCardProps) => {
  const changeColor = isPositive ? '#0f766e' : '#dc2626';

  return (
    <Pressable
      accessibilityRole="summary"
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.headerRow}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.badge}>
          <Text style={[styles.changeText, { color: changeColor }]}>{changeText}</Text>
        </View>
      </View>

      <Text style={styles.value}>{String(value)}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 16,
    backgroundColor: '#f8fafc',
    padding: 16,
    gap: 12,
    justifyContent: 'center',
  },
  cardPressed: {
    backgroundColor: '#f1f5f9',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    color: '#334155',
    fontSize: 14,
    fontWeight: '600',
    flexShrink: 1,
  },
  badge: {
    flexShrink: 1,
    alignItems: 'flex-end',
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'right',
  },
  value: {
    color: '#0f172a',
    fontSize: 24,
    fontWeight: '700',
    flexShrink: 1,
  },
});

export default MetricCard;
