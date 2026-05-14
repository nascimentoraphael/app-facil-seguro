import { colors } from '@/theme';
import { FC } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { CustomText } from '../CustomText';

interface FormStepProps {
  value: number;
  stepStatus: 'finished' | 'current' | 'upcoming';
  onPress?: () => void;
}
export const FormStep: FC<FormStepProps> = ({
  stepStatus,
  value,
  onPress,
}: FormStepProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.currentStep,
        {
          backgroundColor:
            stepStatus === 'current'
              ? colors.primary
              : stepStatus === 'finished'
                ? colors.green[300]
                : colors.gray[100],
        },
      ]}
    >
      <CustomText
        fontType="PoppinsSemiBold"
        style={{
          fontSize: 16,
          color: stepStatus !== 'upcoming' ? colors.white : colors.gray[300],
        }}
      >
        {value}
      </CustomText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  currentStep: {
    backgroundColor: colors.primary,
    borderRadius: 4,
    width: 45,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
