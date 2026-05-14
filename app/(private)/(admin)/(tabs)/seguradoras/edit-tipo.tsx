import { useInsuranceType } from '@/data/InsuranceType';
import { Button, CustomTitle } from '@/presentation/atomic/atoms';
import { ControlledTextInput } from '@/presentation/atomic/molecules';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { maskPhone } from '@/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { ActivityIndicator, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import z from 'zod';
import { colors } from '@/theme';

const schema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  siteUri: z.string().min(1, 'Link para o site é obrigatório'),
  generalConditionsUri: z.string().min(1, 'Link para condições gerais é obrigatório'),
  claimPhoneNumber: z.string().min(1, 'Contato de Sinistro é obrigatório'),
  attendantPhoneNumber: z.string().min(1, 'Contato com Atendente é obrigatório'),
  botPhoneNumber: z.string().min(1, 'Contato com Atendimento Automático é obrigatório'),
  doubtPhoneNumber: z.string().min(1, 'Contato de Dúvidas é obrigatório'),
});

type FormProps = z.infer<typeof schema>;

export default function EditTipo() {
  const { tipoId } = useLocalSearchParams<{ tipoId: string }>();
  const {
    getInsuranceTypeById,
    getInsuranceTypeByIdRequestStatus,
    insuranceTypeById,
    updateInsuranceType,
    updateInsuranceTypeRequestStatus,
  } = useInsuranceType();

  useFocusEffect(
    useCallback(() => {
      getInsuranceTypeById(tipoId!);
    }, [tipoId]),
  );

  const { control, handleSubmit, reset } = useForm<FormProps>({
    defaultValues: {
      name: '',
      siteUri: '',
      generalConditionsUri: '',
      claimPhoneNumber: '',
      attendantPhoneNumber: '',
      botPhoneNumber: '',
      doubtPhoneNumber: '',
    },
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    if (!insuranceTypeById) return;
    reset({
      name: insuranceTypeById.name,
      siteUri: insuranceTypeById.siteUri ?? '',
      generalConditionsUri: insuranceTypeById.generalConditionsUri ?? '',
      claimPhoneNumber: insuranceTypeById.claimPhoneNumber
        ? maskPhone(insuranceTypeById.claimPhoneNumber)
        : '',
      attendantPhoneNumber: insuranceTypeById.attendantPhoneNumber
        ? maskPhone(insuranceTypeById.attendantPhoneNumber)
        : '',
      botPhoneNumber: insuranceTypeById.botPhoneNumber
        ? maskPhone(insuranceTypeById.botPhoneNumber)
        : '',
      doubtPhoneNumber: insuranceTypeById.doubtPhoneNumber
        ? maskPhone(insuranceTypeById.doubtPhoneNumber)
        : '',
    });
  }, [insuranceTypeById]);

  const onSubmit = (data: FormProps) => {
    updateInsuranceType(tipoId!, {
      name: data.name,
      siteUri: data.siteUri,
      generalConditionsUri: data.generalConditionsUri,
      claimPhoneNumber: data.claimPhoneNumber.replace(/\D/g, ''),
      attendantPhoneNumber: data.attendantPhoneNumber.replace(/\D/g, ''),
      botPhoneNumber: data.botPhoneNumber.replace(/\D/g, ''),
      doubtPhoneNumber: data.doubtPhoneNumber.replace(/\D/g, ''),
    });
  };

  if (getInsuranceTypeByIdRequestStatus.status === 'pending' || !insuranceTypeById) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <PrivateScreenTemplate title="Editar Tipo de Seguro">
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ gap: 16 }}
      >
        <CustomTitle title="Editar Tipo de Seguro" />

        <ControlledTextInput control={control} label="Nome *" name="name" />

        <ControlledTextInput
          control={control}
          label="Link para o site *"
          name="siteUri"
          keyboardType="url"
          autoCapitalize="none"
        />

        <ControlledTextInput
          control={control}
          label="Link para condições gerais *"
          name="generalConditionsUri"
          keyboardType="url"
          autoCapitalize="none"
        />

        <ControlledTextInput
          control={control}
          label="Contato de Sinistro *"
          name="claimPhoneNumber"
          keyboardType="number-pad"
          formatText={maskPhone}
          maxLength={15}
        />

        <ControlledTextInput
          control={control}
          label="Contato com Atendente *"
          name="attendantPhoneNumber"
          keyboardType="number-pad"
          formatText={maskPhone}
          maxLength={15}
        />

        <ControlledTextInput
          control={control}
          label="Contato com Atendimento Automático *"
          name="botPhoneNumber"
          keyboardType="number-pad"
          formatText={maskPhone}
          maxLength={15}
        />

        <ControlledTextInput
          control={control}
          label="Contato de Dúvidas *"
          name="doubtPhoneNumber"
          keyboardType="number-pad"
          formatText={maskPhone}
          maxLength={15}
        />

        <Button
          text="Salvar"
          onPress={handleSubmit(onSubmit)}
          disabled={updateInsuranceTypeRequestStatus.status === 'pending'}
        />
      </KeyboardAwareScrollView>
    </PrivateScreenTemplate>
  );
}
