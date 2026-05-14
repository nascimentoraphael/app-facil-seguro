import { colors, fontSizes } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import React, { FC, useRef, useState } from 'react';
import {
  Animated,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

interface FabSpeedDialProps {
  options: {
    icon: keyof typeof MaterialIcons.glyphMap;
    label: string;
    onPress: () => void;
  }[];
  style?: StyleProp<ViewStyle>;
}

export const FabSpeedDial: FC<FabSpeedDialProps> = ({ options, style }) => {
  const [open, setOpen] = useState(false);
  const animation = useRef(new Animated.Value(0)).current;

  const toggleMenu = () => {
    const toValue = open ? 0 : 1;
    Animated.timing(animation, {
      toValue,
      duration: 200,
      useNativeDriver: true,
    }).start();
    setOpen(!open);
  };

  const buttonStyle = (index: number) => {
    return {
      transform: [
        {
          translateY: animation.interpolate({
            inputRange: [0, 1],
            outputRange: [0, -index * 60],
          }),
        },
      ],
      opacity: animation,
    };
  };

  return (
    <View style={style}>
      {options?.map((option, index) => (
        <Animated.View
          style={[styles.subButton, buttonStyle(index + 1)]}
          key={index}
        >
          <TouchableOpacity
            activeOpacity={0.7}
            style={[styles.fab, styles.small]}
            onPress={() => {
              option.onPress();
            }}
          >
            <MaterialIcons
              name={option.icon}
              size={24}
              color={colors.primary}
            />
          </TouchableOpacity>
          <Animated.View
            style={[styles.labelContainer, { opacity: animation }]}
          >
            <Text style={styles.label}>{option.label}</Text>
          </Animated.View>
        </Animated.View>
      ))}

      <TouchableOpacity
        style={styles.fab}
        onPress={toggleMenu}
        activeOpacity={0.7}
      >
        <MaterialIcons
          name={open ? 'remove' : 'add'}
          size={24}
          color={colors.white}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  small: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.gray[100],
  },
  subButton: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'absolute',
    right: 0,
  },
  labelContainer: {
    position: 'absolute',
    right: 60,
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 12,
    elevation: 3,
  },
  label: {
    color: colors.gray[700],
    fontSize: fontSizes.xlarge,
  },
});
