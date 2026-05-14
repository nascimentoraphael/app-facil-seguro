import { useBroker } from '@/data/Broker';
import { useInsurer } from '@/data/Insurer';
import { Button, CustomText, CustomTitle } from '@/presentation/atomic/atoms';
import { ControlledTextInput } from '@/presentation/atomic/molecules';
import { SelectImageInput } from '@/presentation/atomic/organisms';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import {
  createInsurerSchema,
  CreateInsurerSchemaProps,
} from '@/presentation/validators';
import { colors, fontSizes } from '@/theme';
import { formatCpfCnpj } from '@/utils/formatCpfCnpj';
import { maskPhone } from '@/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { ImagePickerAsset } from 'expo-image-picker';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

export default function CreateSeguradora() {
  const { createInsurer } = useInsurer();
  const { getBrokers } = useBroker();
  const { insuranceBrokerageId: preselectedBrokerId } =
    useLocalSearchParams<{ insuranceBrokerageId?: string }>();

  const [brokers, setBrokers] = useState<{ id: string; name: string }[]>([]);
  const selectedImageRef = useRef<ImagePickerAsset | null>(null);

  useEffect(() => {
    getBrokers({ page: 0, limit: 100, active: true }).then(res =>
      setBrokers(res.content.map(b => ({ id: b.id, name: b.name }))),
    );
  }, []);

  const { control, handleSubmit, setValue } = useForm<CreateInsurerSchemaProps>({
    defaultValues: {
      image: '',
      name: '',
      cnpj: '',
      siteUri: '',
      generalConditionsUri: '',
      phoneNumber: '',
      insuranceBrokerageId: preselectedBrokerId ?? '',
    },
    resolver: zodResolver(createInsurerSchema),
  });

  const onSubmit = (data: CreateInsurerSchemaProps) => {
    createInsurer({
      ...data,
      cnpj: data.cnpj.replace(/\D/g, ''),
      phoneNumber: data.phoneNumber.replace(/\D/g, ''),
      image: selectedImageRef.current ?? undefined,
    });
  };

  const preselectedBrokerName = brokers.find(b => b.id === preselectedBrokerId)?.name;

  return (
    <PrivateScreenTemplate title="Nova Seguradora">
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ gap: 16 }}
      >
        <CustomTitle title="Nova Seguradora" />

        <SelectImageInput
          label="Imagem"
          description="Selecione a imagem da seguradora"
          onChangeImage={image => {
            selectedImageRef.current = image;
            setValue('image', image?.uri ?? '');
          }}
        />

        <ControlledTextInput control={control} label="Nome *" name="name" />

        <ControlledTextInput
          control={control}
          label="CNPJ *"
          name="cnpj"
          keyboardType="number-pad"
          formatText={formatCpfCnpj}
          maxLength={18}
        />

        <ControlledTextInput
          control={control}
          label="Link para o site *"
          name="siteUri"
          autoCapitalize="none"
          keyboardType="url"
        />

        <ControlledTextInput
          control={control}
          label="Link condições gerais *"
          name="generalConditionsUri"
          autoCapitalize="none"
          keyboardType="url"
        />

        <ControlledTextInput
          control={control}
          label="Telefone *"
          name="phoneNumber"
          keyboardType="number-pad"
          formatText={maskPhone}
          maxLength={15}
        />

        {preselectedBrokerId ? (
          <View style={{ gap: 4 }}>
            <CustomText style={{ fontSize: fontSizes.large }}>Corretora *</CustomText>
            <View style={[styles.brokerItem, styles.brokerItemSelected]}>
              <CustomText style={{ color: colors.white }}>
                {preselectedBrokerName ?? preselectedBrokerId}
              </CustomText>
            </View>
          </View>
        ) : (
          <View style={{ gap: 4 }}>
            <CustomText style={{ fontSize: fontSizes.large }}>Corretora *</CustomText>
            <Controller
              control={control}
              name="insuranceBrokerageId"
              render={({ field: { value, onChange }, fieldState: { error } }) => (
                <>
                  <View style={{ gap: 8 }}>
                    {brokers.map(broker => (
                      <TouchableOpacity
                        key={broker.id}
                        style={[
                          styles.brokerItem,
                          value === broker.id && styles.brokerItemSelected,
                        ]}
                        onPress={() => onChange(broker.id)}
                      >
                        <CustomText
                          style={value === broker.id ? { color: colors.white } : undefined}
                        >
                          {broker.name}
                        </CustomText>
                      </TouchableOpacity>
                    ))}
                  </View>
                  {error && (
                    <CustomText style={{ color: colors.red[300], fontSize: fontSizes.small }}>
                      {error.message}
                    </CustomText>
                  )}
                </>
              )}
            />
          </View>
        )}

        <Button text="Cadastrar" onPress={handleSubmit(onSubmit)} />
      </KeyboardAwareScrollView>
    </PrivateScreenTemplate>
  );
}

const styles = StyleSheet.create({
  brokerItem: {
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  brokerItemSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
});
