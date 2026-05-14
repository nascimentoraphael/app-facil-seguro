import { colors, fontSizes } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { FC, useState } from 'react';
import {
  StyleProp,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  View,
} from 'react-native';
import { CustomText } from '../../atoms';

interface SelectInputProps {
  options?: string[];
  label?: string;
  placeholder?: string;
  inputStyle?: StyleProp<TextStyle>;
  onChange?: (value: string) => void;
  value?: string;
}

export const SelectInput: FC<SelectInputProps> = ({
  options = [],
  label,
  inputStyle,
  value,
  onChange,
  placeholder = 'Selecione uma opção',
}) => {
  const [selectedOption, setSelectedOption] = useState<string | undefined>(
    value,
  );
  const [showOptions, setShowOptions] = useState<boolean>(false);

  const handleSelectOption = (option: string) => {
    onChange && onChange(option);
    setSelectedOption(option);
    setShowOptions(false);
  };

  return (
    <View style={[styles.inputContainer, inputStyle]}>
      {label && <CustomText style={styles.inputLabel}>{label}</CustomText>}
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.selectContainer}
          onPress={() => setShowOptions(!showOptions)}
        >
          <CustomText style={styles.optionText}>
            {selectedOption || placeholder}
          </CustomText>
          <MaterialIcons
            name={showOptions ? 'arrow-drop-up' : 'arrow-drop-down'}
            size={24}
            color={colors.gray[300]}
          />
        </TouchableOpacity>
        {showOptions && (
          <View style={styles.optionsContainer}>
            {[placeholder, ...options].map((option, index) => (
              <TouchableOpacity
                key={index}
                style={styles.option}
                onPress={() => handleSelectOption(option)}
              >
                <CustomText style={styles.optionText}>{option}</CustomText>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    backgroundColor: colors.white,
    minHeight: 46,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  inputContainer: {
    gap: 8,
  },
  inputLabel: {
    color: colors.black,
    fontSize: fontSizes.large,
  },
  divider: {},
  selectContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
    width: '100%',
  },
  optionsContainer: {
    width: '100%',
    padding: 8,
    minWidth: 200,
    gap: 8,
  },
  option: {
    borderTopWidth: 1,
    paddingVertical: 4,
    borderTopColor: colors.inputBorder,
  },
  optionText: {
    color: colors.gray[700],
    fontSize: fontSizes.large,
  },
});
