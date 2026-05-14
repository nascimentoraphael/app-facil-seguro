import { useRoadMap } from '@/data';
import {
  CreateRoadMapStep1DTO,
  createRoadMapStep1Schema,
} from '@/presentation/validators';
import { colors } from '@/theme';
import { formatCurrency } from '@/utils';
import { removeMask } from '@/utils/removeMask';
import { unformatCurrencyBRToNumber } from '@/utils/unformatCurrency';
import { zodResolver } from '@hookform/resolvers/zod';
import { FC, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useWindowDimensions, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { Button, CustomTitle } from '../../atoms';
import { ControlledTextInput } from '../../molecules';
import { ControlledDateRangePicker } from '../../molecules/ControlledDateRangePicker';

type CreateRoadMapStep1Props = {
  next: () => void;
};

export const CreateRoadMapStep1: FC<CreateRoadMapStep1Props> = ({ next }) => {
  const { setCreateRoadMapRequest, createRoadMapRequest } = useRoadMap();
  const windowSize = useWindowDimensions();

  const { control, handleSubmit, setValue, watch } =
    useForm<CreateRoadMapStep1DTO>({
      defaultValues: {
        endDate: new Date(),
        initialDate: new Date(),
        clientName: '',
        budget: '',
        partySize: '',
        purpose: '',
        note: '',
      },
      resolver: zodResolver(createRoadMapStep1Schema),
    });

  useEffect(() => {
    if (!createRoadMapRequest.clientName) return;

    setValue('initialDate', new Date(createRoadMapRequest.initialDate));
    setValue('endDate', new Date(createRoadMapRequest.endDate));
    setValue('clientName', createRoadMapRequest.clientName);
    setValue('budget', String(createRoadMapRequest.budget));
    setValue('partySize', String(createRoadMapRequest.partySize));
    setValue('purpose', createRoadMapRequest.purpose);
    setValue('note', createRoadMapRequest.note);
  }, [createRoadMapRequest]);

  const onSubmit = (data: CreateRoadMapStep1DTO) => {
    setCreateRoadMapRequest({
      budget: unformatCurrencyBRToNumber(data.budget)!,
      clientName: data.clientName,
      endDate: new Date(data.endDate).toISOString(),
      initialDate: new Date(data.initialDate).toISOString(),
      note: data.note || '',
      partySize: Number(removeMask(data.partySize)),
      purpose: data.purpose,
      destinies: [],
    });

    next();
  };

  return (
    <KeyboardAwareScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ gap: 16 }}
    >
      <CustomTitle title="Novo Roteiro" />
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <ControlledDateRangePicker
          control={control}
          startName="initialDate"
          endName="endDate"
          label="Selecione o período da viagem *"
          colors={{ primary: colors.primary, white: '#FFF', text: '#111827' }}
          previousTitle="Anterior"
          nextTitle="Próximo"
          // minDate={new Date()} // opcional
          // maxDate={addDays(new Date(), 60)} // opcional
          width={windowSize.width - 16}
        />
        {/* <Controller
          control={control}
          name="initialDate"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <View style={{ gap: 4, width: '48%' }}>
              <DatePickerInput
                label="Data Inicial *"
                placeholder="00/00/0000"
                value={value}
                onDateChange={onChange}
              />
              {error?.message && <FormError errorMessage={error.message} />}
            </View>
          )}
        />
        <Controller
          control={control}
          name="endDate"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <View style={{ gap: 4, width: '48%' }}>
              <DatePickerInput
                label="Data Final *"
                value={value}
                placeholder="00/00/0000"
                onDateChange={onChange}
              />
              {error?.message && <FormError errorMessage={error.message} />}
            </View>
          )}
        /> */}
      </View>
      <ControlledTextInput
        control={control}
        label="Nome do Cliente *"
        name="clientName"
      />
      <ControlledTextInput
        control={control}
        label="Orçamento *"
        name="budget"
        formatText={formatCurrency}
        keyboardType="numeric"
      />
      <ControlledTextInput
        control={control}
        label="Quantidade de Pessoas *"
        formatText={value => String(value)}
        name="partySize"
        keyboardType="numeric"
      />
      <ControlledTextInput
        control={control}
        label="Natureza da Viagem *"
        name="purpose"
      />
      <ControlledTextInput
        control={control}
        label="Observação (Opcional)"
        multiline
        numberOfLines={4}
        name="note"
      />
      <Button text="Continuar" onPress={handleSubmit(onSubmit)} />
    </KeyboardAwareScrollView>
  );
};
