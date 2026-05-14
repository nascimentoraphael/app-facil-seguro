import {
  CreateRoadMapStep2DTO,
  createRoadMapStep2Schema,
  DestinyDTO,
} from '@/presentation/validators';
import { colors, fontSizes, paddings } from '@/theme';
import { zodResolver } from '@hookform/resolvers/zod';
import { FC, useEffect, useRef } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { Button, CustomText, FormError, IconButton } from '../../atoms';

import { useRoadMap } from '@/data';
import { showToast } from '@/utils';
import { MaterialIcons } from '@expo/vector-icons';
import { ActionSheetRef } from 'react-native-actions-sheet';
import { ModalLoading } from '../../molecules/ModalLoading';
import { DatePickerInput } from '../../organisms';
import { AddDestintyActionSheet } from '../../organisms/AddDestinyActionSheet';

type CreateRoadMapStep2Props = {
  prev: () => void;
  finish: () => void;
};

export const CreateRoadMapStep2: FC<CreateRoadMapStep2Props> = ({
  prev,
  finish,
}) => {
  const {
    createRoadMapRequest,
    setCreateRoadMapRequest,
    createRoadMap,
    createRoadMapRequestStatus,
  } = useRoadMap();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateRoadMapStep2DTO>({
    defaultValues: {
      destinies: [],
    },
    resolver: zodResolver(createRoadMapStep2Schema),
  });

  const {
    control: destinyControl,
    handleSubmit: handleDestinySubmit,
    reset: resetDestiny,
  } = useForm<DestinyDTO>({
    defaultValues: {
      endDate: new Date(),
      initialDate: new Date(),
      name: '',
    },
  });

  const { append, fields, remove } = useFieldArray({
    control,
    name: 'destinies',
  });

  const actionSheetRef = useRef<ActionSheetRef>(null);

  const onSubmit = () => {
    createRoadMap(createRoadMapRequest);
  };

  useEffect(() => {
    if (errors?.destinies?.message) {
      showToast({
        subtitle: errors.destinies.message,
        title: 'Erro',
        variant: 'error',
      });
    }
  }, [errors]);

  useEffect(() => {
    if (createRoadMapRequestStatus.status === 'succeeded') {
      finish();
    }
  }, [createRoadMapRequestStatus]);

  return (
    <>
      <ModalLoading
        visible={createRoadMapRequestStatus.status === 'pending'}
        message="Gerando Roteiro..."
      />
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 16, flex: 1 }}
      >
        <CustomText
          fontType="PoppinsMedium"
          style={{ color: colors.primary, fontSize: fontSizes.xlarge }}
        >
          Destinos
        </CustomText>
        <View
          style={{
            flexGrow: 1,
            gap: 16,
          }}
        >
          {fields.map((field, index) => (
            <View
              key={field.id}
              style={{
                width: '100%',
                gap: 8,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <View
                  style={{ gap: 4, flexDirection: 'row', alignItems: 'center' }}
                >
                  <MaterialIcons
                    name="public"
                    size={18}
                    color={colors.primary}
                  />
                  <CustomText fontType="PoppinsMedium">
                    {field.name || `Destino ${index + 1}`}
                  </CustomText>
                </View>
                <IconButton
                  iconColor={colors.primary}
                  iconName="close"
                  onPress={() => remove(index)}
                />
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  width: '100%',
                }}
              >
                <Controller
                  control={control}
                  name={`destinies.${index}.initialDate` as const}
                  render={({
                    field: { onChange, value },
                    fieldState: { error },
                  }) => (
                    <View style={{ gap: 4, width: '48%' }}>
                      <DatePickerInput
                        label="Data Inicial *"
                        placeholder="00/00/0000"
                        onDateChange={onChange}
                        value={new Date(value)}
                      />
                      {error?.message && (
                        <FormError errorMessage={error.message} />
                      )}
                    </View>
                  )}
                />
                <Controller
                  control={control}
                  name={`destinies.${index}.endDate` as const}
                  render={({
                    field: { onChange, value },
                    fieldState: { error },
                  }) => (
                    <View style={{ gap: 4, width: '48%' }}>
                      <DatePickerInput
                        label="Data Final *"
                        placeholder="00/00/0000"
                        onDateChange={onChange}
                        value={new Date(value)}
                      />
                      {error?.message && (
                        <FormError errorMessage={error.message} />
                      )}
                    </View>
                  )}
                />
              </View>
            </View>
          ))}
          <Button
            text="Adicionar Destino"
            onPress={() => actionSheetRef.current?.show()}
            variant="outlined"
          />
        </View>

        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            justifyContent: 'space-between',
          }}
        >
          <TouchableOpacity
            onPress={prev}
            style={{
              padding: paddings.sm,
              backgroundColor: colors.gray[200],
              borderRadius: 8,
              alignItems: 'center',
              justifyContent: 'center',
              width: '15%',
            }}
          >
            <MaterialIcons
              color={colors.gray[500]}
              size={18}
              style={{ marginRight: -6 }}
              name="arrow-back-ios"
            />
          </TouchableOpacity>
          <Button
            containerStyle={{ width: '80%' }}
            text="Gerar Roteiro"
            onPress={handleSubmit(onSubmit)}
          />
        </View>
      </KeyboardAwareScrollView>
      <AddDestintyActionSheet
        control={destinyControl}
        ref={actionSheetRef}
        onAdd={handleDestinySubmit(data => {
          setCreateRoadMapRequest({
            ...(createRoadMapRequest || {}),
            destinies: [
              ...(createRoadMapRequest?.destinies || []),
              {
                city: data.name.split(' - ')[0],
                country: data.name.split(' - ')[1],
                initialDate: new Date(data.initialDate).toISOString(),
                endDate: new Date(data.endDate).toISOString(),
              },
            ],
          });
          append(data);
          actionSheetRef.current?.hide();
          resetDestiny();
        })}
      />
    </>
  );
};
