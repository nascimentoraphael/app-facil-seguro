import { colors, fontSizes } from '@/theme';
import { FC, useState } from 'react';
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { CustomText } from '../../atoms';

interface RadioButtonProps {
  options: string[];
  label?: string;
  onChange: (value: string) => void;
  inputStyle?: StyleProp<ViewStyle>;
  value?: string;
}

export const RadioGroup: FC<RadioButtonProps> = ({
  options,
  label,
  onChange,
  inputStyle,
  value,
}) => {
  const [selectedOption, setSelectedOption] = useState<string | undefined>(
    value,
  );

  const handleSelectOption = (option: string) => {
    setSelectedOption(option);
    onChange(option);
  };

  return (
    <View style={[styles.inputContainer, inputStyle]}>
      {label && <CustomText style={styles.inputLabel}>{label}</CustomText>}
      <View style={styles.container}>
        {options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={styles.radioButtonContainer}
            onPress={() => handleSelectOption(option)}
          >
            <View style={styles.radioButton}>
              {selectedOption === option && (
                <View style={styles.radioChecked} />
              )}
            </View>
            <CustomText style={styles.optionText}>{option}</CustomText>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: 8,
  },
  radioButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  radioChecked: {
    width: 10,
    height: 10,
    backgroundColor: colors.primary,
    borderRadius: 1000,
  },
  optionText: {
    fontSize: fontSizes.large,
  },
  inputContainer: {
    gap: 8,
  },
  inputLabel: {
    color: colors.black,
    fontSize: fontSizes.large,
  },
});
