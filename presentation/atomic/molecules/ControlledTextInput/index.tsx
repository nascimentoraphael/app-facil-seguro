import React from 'react';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { StyleSheet, TextInputProps, View } from 'react-native';
import { FormError, Input } from '../../atoms';

type ControlledTextInputProps<T extends FieldValues> = TextInputProps & {
  name: Path<T>;
  control: Control<T>;
  label: string;
  placeholder?: string;
  formatText?: (value: string) => string;
};

export const ControlledTextInput = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder = 'Digite aqui',
  formatText,
  ...props
}: ControlledTextInputProps<T>) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <View style={styles.inputContainer}>
          <Input
            label={label}
            placeholder={placeholder}
            value={
              formatText
                ? formatText(value as unknown as string)
                : (value as unknown as string)
            }
            onChangeText={text =>
              onChange(formatText ? formatText(text) : text)
            }
            {...props}
          />
          {error?.message && <FormError errorMessage={error.message} />}
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    gap: 8,
    width: '100%',
  },
});
