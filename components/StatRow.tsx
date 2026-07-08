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
      <Text>{label}</Text>
      <Text>{String(value)}</Text>
    </View>
  );
};

export default StatRow;
