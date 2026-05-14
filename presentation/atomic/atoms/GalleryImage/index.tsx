import { colors } from '@/theme';
import React from 'react';
import { Image, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { IconButton } from '../IconButton';

interface GalleryImageProps {
  imageUri: string;
  onRemoveImage: (image: string) => void;
}

const GalleryImage: React.FC<GalleryImageProps> = ({
  imageUri,
  onRemoveImage,
}) => {
  const { width } = useWindowDimensions();
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const handleRemove = () => {
    opacity.value = withTiming(0, { duration: 300 });
    scale.value = withTiming(0, { duration: 300 }, () => {
      runOnJS(onRemoveImage)(imageUri);
    });
  };

  return (
    <Animated.View style={[animatedStyle]}>
      <View style={styles.container}>
        <IconButton
          onPress={handleRemove}
          style={styles.iconButton}
          iconSize={18}
          iconColor={colors.gray[900]}
          iconName="close"
        />
        <Image
          source={{ uri: imageUri }}
          style={[
            styles.image,
            { width: width / 3 - 26, height: width / 3 - 26 },
          ]}
        />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  iconButton: {
    zIndex: 1000,
    position: 'absolute',
    top: -8,
    right: -8,
    borderRadius: 100,
    backgroundColor: colors.gray[200],
    padding: 2,
    width: 24,
  },
  image: {
    borderRadius: 8,
  },
});

export default GalleryImage;
