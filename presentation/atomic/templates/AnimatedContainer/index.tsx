import { colors } from '@/theme';
import { useFocusEffect } from 'expo-router';
import { FC, ReactNode, useCallback, useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

interface AnimatedContainerProps {
  children: ReactNode;
  animateOnFocus?: boolean;
  isLoading?: boolean;
}

export const AnimatedContainer: FC<AnimatedContainerProps> = ({
  children,
  animateOnFocus = false,
  isLoading,
}) => {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(30);

  const runAnimation = () => {
    opacity.value = withTiming(1, {
      duration: 300,
      easing: Easing.out(Easing.ease),
    });
    translateY.value = withTiming(0, {
      duration: 300,
      easing: Easing.out(Easing.ease),
    });
  };

  useEffect(() => {
    if (!animateOnFocus) runAnimation();
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (animateOnFocus) {
        opacity.value = 0;
        translateY.value = 30;

        runAnimation();
      }
    }, [animateOnFocus]),
  );

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[{ flex: 1 }, animatedStyle]}>
      {isLoading ? (
        <View
          style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
        >
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        children
      )}
    </Animated.View>
  );
};
