import React from 'react';
import { Pressable, Text, View } from 'react-native';

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
  disabled: boolean;
};

export const PrimaryButton = ({ title, onPress, disabled }: PrimaryButtonProps) => {
  return (
    <View>
      <Pressable
        onPress={onPress}
        disabled={disabled}
        accessibilityRole="button"
        style={{
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderRadius: 999,
          backgroundColor: disabled ? '#9ca3af' : '#2563eb',
          opacity: disabled ? 0.7 : 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ color: '#ffffff', fontWeight: '600' }}>{title}</Text>
      </Pressable>
    </View>
  );
};

export default PrimaryButton;
