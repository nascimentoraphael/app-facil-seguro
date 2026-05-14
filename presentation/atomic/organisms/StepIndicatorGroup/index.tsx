import { colors } from '@/theme';
import { FC } from 'react';
import { StyleSheet, View } from 'react-native';

type StepIndicatorGroupProps = {
  index: number;
  stepLength: number;
};

export const StepIndicatorGroup: FC<StepIndicatorGroupProps> = ({
  index,
  stepLength,
}) => {
  return (
    <View style={styles.stepFormContainer}>
      {Array.from({ length: stepLength }).map((_, stepIndex) => {
        return (
          <View
            key={stepIndex}
            style={
              stepIndex === index
                ? styles.stepFormActive
                : styles.stepFormDefault
            }
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  stepFormContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    gap: 8,
  },
  stepFormDefault: {
    backgroundColor: colors.gray[100],
    borderRadius: 100,
    width: 24,
    height: 6,
  },
  stepFormActive: {
    backgroundColor: colors.green[200],
    borderRadius: 100,
    width: 48,
    height: 6,
  },
});
