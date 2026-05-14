import { colors, fontFamily, fontSizes } from '@/theme';
import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet } from 'react-native';

type ToggleButtonProps = {
  value: boolean;
  onChange: (value: boolean) => void;
};

export default function ToggleButton({ value, onChange }: ToggleButtonProps) {
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: value ? 1 : 0,
      duration: 250,
      useNativeDriver: false,
    }).start();
  }, [value]);

  const thumbTranslate = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 20],
  });

  const trackColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#c4c4c4', colors.primary],
  });

  const labelColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#5d5d5d', colors.primary],
  });

  return (
    <Pressable style={styles.container} onPress={() => onChange(!value)}>
      <Animated.View style={[styles.track, { backgroundColor: trackColor }]}>
        <Animated.View
          style={[styles.thumb, { transform: [{ translateX: thumbTranslate }] }]}
        />
      </Animated.View>
      <Animated.Text style={[styles.label, { color: labelColor }]}>
        {value ? 'Ativo' : 'Inativo'}
      </Animated.Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    height: 20,
    width: 92,
  },
  track: {
    width: 40,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
  },
  thumb: {
    position: 'absolute',
    top: 2,
    left: 2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
    elevation: 2,
  },
  label: {
    width: 48,
    fontSize: fontSizes.large,
    fontFamily: fontFamily.poppins.regular,
    lineHeight: 20,
  },
});
