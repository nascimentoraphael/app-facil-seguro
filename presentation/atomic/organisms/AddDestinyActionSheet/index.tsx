import { DestinyDTO } from '@/presentation/validators';
import { colors, paddings } from '@/theme';
import { formatDate } from '@/utils';
import { FC, useState } from 'react';
import { Control, Controller } from 'react-hook-form';
import { View } from 'react-native';
import ActionSheet, { ActionSheetRef } from 'react-native-actions-sheet';
import { Button, CustomText, FormError } from '../../atoms';
import { GooglePlacesInput } from '../../atoms/GooglePlacesInput';
import { InputIcon } from '../../molecules';
import { ControlledDateRangePicker } from '../../molecules/ControlledDateRangePicker';
import { BaseModal } from '../BaseModal';

type AddDestintyActionSheetProps = {
  control: Control<DestinyDTO>;
  onAdd: () => void;
  ref: React.Ref<ActionSheetRef>;
};

export const AddDestintyActionSheet: FC<AddDestintyActionSheetProps> = ({
  control,
  onAdd,
  ref,
}) => {
  const [showDatePicker, setShowDatePicker] = useState(false);

  const formatedRangeDate =
    formatDate(control._formValues.initialDate) +
    ' - ' +
    formatDate(control._formValues.endDate);

  return (
    <>
      <BaseModal visible={showDatePicker} style={{ padding: paddings.lg }}>
        <ControlledDateRangePicker
          control={control}
          endName="endDate"
          startName="initialDate"
          width={320}
          colors={{
            primary: colors.primary,
          }}
        />
        <Button text="Selecionar" onPress={() => setShowDatePicker(false)} />
      </BaseModal>
      <ActionSheet ref={ref} containerStyle={{ paddingBottom: paddings.lg }}>
        <View
          style={{
            padding: paddings.lg,
            gap: 16,
            alignItems: 'center',
          }}
        >
          <CustomText fontType="PoppinsMedium">Adicionar Destino</CustomText>
          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <View style={{ gap: 4, width: '100%' }}>
                <GooglePlacesInput
                  value={value}
                  onPlaceSelect={({ structuredFormat }) =>
                    onChange(
                      `${structuredFormat.mainText.text} - ${structuredFormat.secondaryText?.text}`,
                    )
                  }
                />
                {error?.message && <FormError errorMessage={error.message} />}
              </View>
            )}
          />

          <InputIcon
            iconName="calendar-month"
            placeholder="Selecione as datas"
            role="button"
            value={formatedRangeDate || ''}
            showSoftInputOnFocus={false}
            onPress={() => setShowDatePicker(true)}
          />
          <Button text="Adicionar" onPress={onAdd} />
        </View>
      </ActionSheet>
    </>
  );
};
