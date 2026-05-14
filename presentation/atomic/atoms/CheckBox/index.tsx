import { colors } from '@/theme';
import React, { useEffect, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { CustomText } from '../CustomText';

interface CheckboxProps {
  onChange: (checked: boolean) => void;
  value: boolean;
  label: string;
  id?: string;
  defaultValues?: string[];
}

const Checkbox: React.FC<CheckboxProps> = ({
  onChange,
  label,
  value,
  id = '',
  defaultValues,
}) => {
  const [checked, setChecked] = useState<boolean>(value);

  const handleCheckboxChange = () => {
    const newChecked = !checked;
    setChecked(newChecked);
    onChange(newChecked);
  };

  useEffect(() => {
    if (defaultValues?.includes(id)) setChecked(true);
  }, [id]);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={handleCheckboxChange}
      style={styles.container}
    >
      <View style={styles.checkbox}>
        {checked && <View style={styles.checkedBox} />}
      </View>
      <CustomText style={{ flexShrink: 1 }} fontType="PoppinsRegular">
        {label}
      </CustomText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: 4,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedBox: {
    width: 12,
    height: 12,
    backgroundColor: colors.primary,
  },
});

export default Checkbox;
