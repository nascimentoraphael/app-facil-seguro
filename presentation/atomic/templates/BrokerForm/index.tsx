import { Button, CustomText, CustomTitle } from '@/presentation/atomic/atoms';
import { ControlledTextInput } from '@/presentation/atomic/molecules';
import {
  createBrokerSchema,
  CreateBrokerSchemaProps,
} from '@/presentation/validators/Broker';
import { colors, fontSizes } from '@/theme';
import { maskPhone } from '@/utils';
import { formatCep } from '@/utils/formatCep';
import { formatCpfCnpj } from '@/utils/formatCpfCnpj';
import { zodResolver } from '@hookform/resolvers/zod';
import { FC } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, Switch, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { SelectImageInput } from '../../organisms';

type BrokerFormProps = {
  initialData?: CreateBrokerSchemaProps;
  onSubmit: (data: CreateBrokerSchemaProps) => void;
  mode?: 'create' | 'edit';
};

export const BrokerForm: FC<BrokerFormProps> = ({ onSubmit, initialData, mode = 'create' }) => {
  const { control, handleSubmit, setValue } = useForm<CreateBrokerSchemaProps>({
    defaultValues: initialData ?? {
      active: true,
      image: '',
      name: '',
      cnpj: '',
      responsibleName: '',
      phoneNumber: '',
      susep: '',
      address: {
        city: '',
        complement: '',
        neighborhood: '',
        number: '',
        state: '',
        street: '',
        zipCode: '',
      },
    },
    resolver: zodResolver(createBrokerSchema),
  });

  return (
    <KeyboardAwareScrollView
      showsVerticalScrollIndicator={false}
      style={{ flex: 1 }}
      contentContainerStyle={{ gap: 16 }}
    >
      <CustomTitle title={mode === 'edit' ? 'Editar Corretora' : 'Nova Corretora'} />

      <SelectImageInput
        label=""
        imageUri={initialData?.image}
        onChangeImage={image =>
          setValue('image', image?.uri as unknown as string)
        }
        description="Selecione a imagem"
      />

      <View style={{ gap: 4 }}>
        <CustomText style={{ fontSize: fontSizes.large }}>Status</CustomText>
        <Controller
          control={control}
          name="active"
          render={({ field: { value, onChange } }) => (
            <View style={styles.statusRow}>
              <CustomText
                fontType="PoppinsMedium"
                style={[
                  styles.statusLabel,
                  { color: value ? colors.green[300] : colors.gray[500] },
                ]}
              >
                {value ? 'Ativo' : 'Inativo'}
              </CustomText>
              <Switch
                value={value}
                onValueChange={onChange}
                trackColor={{ false: colors.gray[200], true: colors.green[100] }}
                thumbColor={value ? colors.green[300] : colors.gray[300]}
              />
            </View>
          )}
        />
      </View>

      <View style={{ gap: 8 }}>
        <ControlledTextInput control={control} label="Nome *" name="name" />
        <ControlledTextInput
          control={control}
          label="CNPJ *"
          formatText={formatCpfCnpj}
          name="cnpj"
          maxLength={18}
          keyboardType="number-pad"
        />
        <ControlledTextInput
          control={control}
          label="SUSEP"
          name="susep"
          maxLength={18}
          keyboardType="number-pad"
        />
        <ControlledTextInput
          control={control}
          label="Responsável *"
          name="responsibleName"
        />
        <ControlledTextInput
          control={control}
          label="Telefone *"
          name="phoneNumber"
          keyboardType="number-pad"
          formatText={maskPhone}
          maxLength={15}
        />
      </View>

      <CustomTitle title="Endereço" />

      <View style={{ gap: 8 }}>
        <ControlledTextInput
          control={control}
          label="CEP *"
          name="address.zipCode"
          formatText={formatCep}
          keyboardType="number-pad"
          maxLength={9}
        />
        <ControlledTextInput
          control={control}
          label="Estado *"
          name="address.state"
          maxLength={2}
        />
        <ControlledTextInput
          control={control}
          label="Cidade *"
          name="address.city"
        />
        <ControlledTextInput
          control={control}
          label="Bairro *"
          name="address.neighborhood"
        />
        <ControlledTextInput
          control={control}
          label="Logradouro *"
          name="address.street"
        />
        <ControlledTextInput
          control={control}
          label="Número *"
          name="address.number"
          keyboardType="number-pad"
        />
        <ControlledTextInput
          control={control}
          label="Complemento (Opcional)"
          name="address.complement"
        />
      </View>

      <Button text={mode === 'edit' ? 'Salvar' : 'Cadastrar'} onPress={handleSubmit(onSubmit)} />
    </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  statusLabel: {
    fontSize: fontSizes.xlarge,
  },
});
