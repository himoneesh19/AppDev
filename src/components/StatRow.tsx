import React from 'react';
import { Text, View } from 'react-native';

type StatRowProps = {
  label: string;
  value: string | number;
};

export const StatRow = ({ label, value }: StatRowProps) => {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
      }}
    >
      <Text style={{ fontWeight: '600', color: '#475569' }}>{label}</Text>
      <Text style={{ color: '#0f172a', flexShrink: 1, textAlign: 'right' }}>
        {String(value)}
      </Text>
    </View>
  );
};

export default StatRow;
