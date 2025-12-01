import React, { useState } from 'react';
import { View, StyleSheet, ViewStyle, ImageStyle, StyleProp } from 'react-native';
import { Image, ImageProps } from 'expo-image';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';

interface ImageWithFallbackProps extends Omit<ImageProps, 'style'> {
  source: { uri: string } | number;
  style?: any;
  fallbackIconSize?: number;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  source,
  style,
  fallbackIconSize = 48,
  ...imageProps
}) => {
  const { theme } = useTheme();
  const [didError, setDidError] = useState(false);

  const handleError = () => {
    setDidError(true);
  };

  if (didError) {
    return (
      <View
        style={[
          styles.fallbackContainer,
          { backgroundColor: theme.muted },
          style as ViewStyle,
        ]}
      >
        <Feather
          name="image"
          size={fallbackIconSize}
          color={theme.mutedForeground}
        />
      </View>
    );
  }

  return (
    <Image
      {...imageProps}
      source={source}
      style={style}
      onError={handleError}
      transition={200}
    />
  );
};

const styles = StyleSheet.create({
  fallbackContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
