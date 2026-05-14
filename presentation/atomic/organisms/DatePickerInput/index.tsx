import { colors, fontSizes, paddings } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import DateTimePicker, { DateType } from 'react-native-ui-datepicker';
import { CustomText } from '../../atoms';
import { BaseModal } from '../BaseModal';

interface DatePickerProps {
  onDateChange: (date: Date) => void;
  placeholder?: string;
  label?: string;
  inputStyle?: StyleProp<ViewStyle>;
  value?: Date;
}

export const DatePickerInput: React.FC<DatePickerProps> = ({
  onDateChange,
  placeholder,
  inputStyle,
  label,
  value,
}) => {
  const [showPicker, setShowPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<DateType>();

  const handleDateChange = (date: DateType) => {
    if (date) {
      setSelectedDate(date);
      onDateChange(date as Date);
    }
  };

  const handlePress = () => {
    setShowPicker(true);
  };

  useEffect(() => {
    if (value) {
      setSelectedDate(value);
    }
  }, [value]);

  return (
    <View style={[styles.inputContainer, inputStyle]}>
      {label && <CustomText style={styles.inputLabel}>{label}</CustomText>}
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.datePickerContainer}
          onPress={handlePress}
        >
          {placeholder && !selectedDate ? (
            <CustomText style={styles.placeholder}>{placeholder}</CustomText>
          ) : (
            <CustomText style={styles.text}>
              {selectedDate
                ? ((selectedDate instanceof Date
                    ? selectedDate
                    : typeof selectedDate === 'object' &&
                        typeof (selectedDate as any).toDate === 'function'
                      ? (selectedDate as any).toDate()
                      : typeof selectedDate === 'string' ||
                          typeof selectedDate === 'number'
                        ? new Date(selectedDate)
                        : null
                  )?.toLocaleDateString('pt-BR') ?? '')
                : ''}
            </CustomText>
          )}
          <MaterialIcons name="calendar-today" size={18} color={colors.black} />
        </TouchableOpacity>
        <BaseModal
          visible={showPicker}
          onRequestClose={() => setShowPicker(false)}
        >
          <DateTimePicker
            mode="single"
            navigationPosition="right"
            date={selectedDate}
            onChange={({ date }) => handleDateChange(date)}
            locale="pt"
            style={{
              height: 430,
              backgroundColor: colors.white,
              borderRadius: 10,
              padding: paddings.md,
              gap: 12,
            }}
            styles={{
              selected: {
                backgroundColor: colors.primary,
                borderRadius: 8,
              },
              weekday_label: {
                color: colors.black,
                fontWeight: 'bold',
              },
              day_cell: { paddingTop: 8, height: 54 },
              day_label: { color: colors.black },
              selected_label: { color: colors.white },
              month_label: {
                color: colors.black,
                fontSize: 16,
              },
              selected_year: {
                color: colors.primary,
              },
              disabled_label: {
                color: colors.white,
              },
              month_selector_label: {
                color: colors.black,
                fontSize: fontSizes.xxlarge,
              },
              year_selector_label: {
                color: colors.black,
                fontSize: fontSizes.xxlarge,
              },
              button_next_image: {
                width: 25,
                height: 25,
                tintColor: colors.black,
                color: colors.black,
              },
              button_next: {
                color: colors.black,
              },
              button_prev: {
                color: colors.black,
              },
              button_prev_image: {
                width: 25,
                color: colors.black,
                tintColor: colors.black,
                height: 25,
              },
              year_label: {
                color: colors.black,
              },
            }}
          />
        </BaseModal>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
  },
  datePickerContainer: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 8,
    paddingHorizontal: 8,
    minHeight: 46,
  },
  placeholder: {
    fontSize: fontSizes.large,
    color: colors.gray[300],
  },
  text: {
    fontSize: fontSizes.large,
    color: colors.gray[300],
  },
  inputContainer: {
    gap: 8,
  },
  inputLabel: {
    color: colors.black,
    fontSize: fontSizes.large,
  },
});
