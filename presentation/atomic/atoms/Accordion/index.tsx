import { colors, fontSizes, paddings } from '@/theme';
import { MaterialIcons, SimpleLineIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  LayoutChangeEvent,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { CustomText } from '../CustomText';

type IconName = keyof typeof SimpleLineIcons.glyphMap;

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  leftIconName?: IconName;
}

export const Accordion: React.FC<AccordionProps> = ({
  leftIconName,
  title,
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [measuredHeight, setMeasuredHeight] = useState(0);
  const height = useSharedValue(0);

  const toggleAccordion = () => {
    height.value = withTiming(isOpen ? 0 : measuredHeight, { duration: 300 });
    setIsOpen(!isOpen);
  };

  const animatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(height.value, [0, measuredHeight], [0, 1]);
    return {
      height: height.value,
      opacity,
    };
  });

  const onLayout = (event: LayoutChangeEvent) => {
    const contentHeight = event.nativeEvent.layout.height;
    setMeasuredHeight(contentHeight);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={toggleAccordion}
        style={styles.header}
      >
        <View
          style={{
            gap: 8,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {leftIconName && <SimpleLineIcons name={leftIconName} />}
          <CustomText fontType="PoppinsMedium" style={styles.title}>
            {title}
          </CustomText>
        </View>
        <MaterialIcons
          name={isOpen ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
          size={24}
          color={colors.gray[500]}
        />
      </TouchableOpacity>

      <Animated.View
        style={[styles.content, animatedStyle]}
        pointerEvents={isOpen ? 'auto' : 'none'}
      >
        <View style={styles.innerContent} onLayout={onLayout}>
          {children}
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderWidth: 1,
    paddingHorizontal: paddings.md,
    paddingVertical: paddings.sm,
    borderRadius: 8,
    borderColor: colors.gray[200],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  title: {
    fontSize: fontSizes.large,
    color: colors.primary,
    width: '90%',
  },
  content: {
    overflow: 'hidden',
  },
  innerContent: {
    paddingVertical: 8,
    position: 'absolute',
    width: '100%',
  },
});
