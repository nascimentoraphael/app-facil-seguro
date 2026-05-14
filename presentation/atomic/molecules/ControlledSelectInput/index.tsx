import { colors, fontSizes, radius } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { CustomText } from '../../atoms';
import { FormError } from '../../atoms';

export interface SelectOption {
  value: string;
  label: string;
}

interface ControlledSelectInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  options: SelectOption[];
  placeholder?: string;
}

export const ControlledSelectInput = <T extends FieldValues>({
  name,
  control,
  label,
  options,
  placeholder = 'Selecione uma opção',
}: ControlledSelectInputProps<T>) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange }, fieldState: { error } }) => {
        const selected = options.find(o => o.value === value);

        return (
          <DropdownField
            label={label}
            options={options}
            placeholder={placeholder}
            selected={selected}
            error={error?.message}
            onChange={onChange}
          />
        );
      }}
    />
  );
};

function DropdownField({
  label,
  options,
  placeholder,
  selected,
  error,
  onChange,
}: {
  label: string;
  options: SelectOption[];
  placeholder: string;
  selected: SelectOption | undefined;
  error?: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <View style={styles.wrapper}>
      <CustomText style={styles.label}>{label}</CustomText>
      <TouchableOpacity
        style={[styles.trigger, error ? styles.triggerError : null]}
        onPress={() => setOpen(prev => !prev)}
        activeOpacity={0.8}
      >
        <CustomText
          style={selected ? styles.triggerText : styles.triggerPlaceholder}
        >
          {selected ? selected.label : placeholder}
        </CustomText>
        <MaterialIcons
          name={open ? 'arrow-drop-up' : 'arrow-drop-down'}
          size={24}
          color={colors.gray[300]}
        />
      </TouchableOpacity>

      {open && (
        <View style={styles.dropdown}>
          {options.map(option => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.option,
                option.value === selected?.value && styles.optionSelected,
              ]}
              onPress={() => {
                onChange(option.value);
                setOpen(false);
              }}
              activeOpacity={0.7}
            >
              <CustomText
                style={[
                  styles.optionText,
                  option.value === selected?.value && styles.optionTextSelected,
                ]}
              >
                {option.label}
              </CustomText>
              {option.value === selected?.value && (
                <MaterialIcons name="check" size={16} color={colors.white} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      )}

      {error && <FormError errorMessage={error} />}
    </View>
  );
}

import React from 'react';

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  label: {
    fontSize: fontSizes.large,
    color: colors.gray[900],
  },
  trigger: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: radius.sm,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: colors.white,
    minHeight: 48,
  },
  triggerError: {
    borderColor: colors.red[300],
  },
  triggerText: {
    fontSize: fontSizes.large,
    color: colors.gray[900],
    flex: 1,
  },
  triggerPlaceholder: {
    fontSize: fontSizes.large,
    color: colors.placeholder,
    flex: 1,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: radius.sm,
    backgroundColor: colors.white,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.inputBorder,
  },
  optionSelected: {
    backgroundColor: colors.primary,
  },
  optionText: {
    fontSize: fontSizes.large,
    color: colors.gray[700],
  },
  optionTextSelected: {
    color: colors.white,
  },
});
