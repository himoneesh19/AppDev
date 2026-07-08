import React from 'react';
import { Image, View, type ImageSourcePropType, type ImageStyle } from 'react-native';

type AvatarProps = {
  imageUrl: string | ImageSourcePropType;
  size: number;
};

export const Avatar = ({ imageUrl, size }: AvatarProps) => {
  const avatarStyle: ImageStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
  };

  const resolvedSource = typeof imageUrl === 'string' ? { uri: imageUrl } : imageUrl;

  return (
    <View>
      <Image source={resolvedSource} style={avatarStyle} accessibilityLabel="User avatar" />
    </View>
  );
};

export default Avatar;
