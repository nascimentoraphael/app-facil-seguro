import { colors, fontSizes } from '@/theme';
import { FC } from 'react';
import {
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { CustomText } from '../CustomText';

type InputProps = TextInputProps & {
  isPassword?: boolean;
  label?: string;
  inputStyle?: StyleProp<ViewStyle>;
};

export const Input: FC<InputProps> = ({
  label,
  inputStyle,
  multiline,
  ...rest
}) => {
  const isMultiline = multiline ?? false;

  return (
    <View style={[styles.inputContainer, inputStyle]}>
      {label && <CustomText style={styles.inputLabel}>{label}</CustomText>}

      <TextInput
        {...rest}
        multiline={isMultiline}
        placeholderTextColor={colors.placeholder}
        style={[
          styles.container,
          {
            minHeight: isMultiline ? 120 : 46,
            textAlignVertical: isMultiline ? 'top' : 'center',
            paddingTop: isMultiline ? 12 : undefined,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: colors.white,
    borderColor: colors.inputBorder,
    borderWidth: 1,
    color: colors.gray[700],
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
