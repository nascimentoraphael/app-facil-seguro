import { colors, fontSizes, paddings } from '@/theme';
import React, { FC } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { CustomText } from '../../atoms';

interface TimelineStepsProps {
  steps: string[];
}

export const TimelineSteps: FC<TimelineStepsProps> = ({ steps }) => {
  return (
    <FlatList
      data={steps}
      keyExtractor={(_, index) => index.toString()}
      renderItem={({ item, index }) => (
        <View style={styles.stepContainer}>
          <View style={styles.iconWrapper}>
            <View style={styles.circle}>
              <CustomText style={styles.circleText}>{index + 1}</CustomText>
            </View>
            {index < steps.length - 1 && <View style={styles.verticalLine} />}
          </View>

          <CustomText style={styles.stepText}>{item}</CustomText>
        </View>
      )}
    />
  );
};

const CIRCLE_SIZE = 24;

const styles = StyleSheet.create({
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  iconWrapper: {
    width: 30,
    alignItems: 'center',
    position: 'relative',
    paddingTop: 2,
  },
  circle: {
    backgroundColor: colors.primary,
    borderRadius: CIRCLE_SIZE / 2,
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  circleText: {
    color: colors.white,
    fontSize: fontSizes.medium,
    fontWeight: 'bold',
  },
  verticalLine: {
    position: 'absolute',
    top: CIRCLE_SIZE,
    width: 2,
    height: 50,
    backgroundColor: colors.primary,
  },
  stepText: {
    flex: 1,
    fontSize: fontSizes.large,
    color: colors.gray[900],
    paddingLeft: paddings.sm,
    paddingRight: paddings.lg,
  },
});
