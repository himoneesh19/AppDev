import React from 'react';
import { Image, View, type ImageStyle } from 'react-native';

type AvatarProps = {
  imageUrl: string;
  size: number;
};

export const Avatar = ({ imageUrl, size }: AvatarProps) => {
  const avatarStyle: ImageStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
  };

  return (
    <View>
      <Image
        source={{ uri: imageUrl }}
        style={avatarStyle}
        accessibilityLabel="User avatar"
      />
    </View>
  );
};

export default Avatar;
