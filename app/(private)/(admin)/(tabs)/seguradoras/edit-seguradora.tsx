import { useInsurer } from '@/data/Insurer';
import { Button, CustomTitle } from '@/presentation/atomic/atoms';
import { ControlledTextInput } from '@/presentation/atomic/molecules';
import { SelectImageInput } from '@/presentation/atomic/organisms';
import ToggleButton from '@/presentation/atomic/organisms/ToggleButton';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import {
  updateInsurerSchema,
  UpdateInsurerSchemaProps,
} from '@/presentation/validators';
import { maskPhone } from '@/utils';
import { formatCpfCnpj } from '@/utils/formatCpfCnpj';
import { zodResolver } from '@hookform/resolvers/zod';
import { ImagePickerAsset } from 'expo-image-picker';
import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useRef } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ActivityIndicator, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { colors } from '@/theme';

const resolveImageUri = (image: unknown): string | undefined => {
  if (!image) return undefined;
  if (typeof image === 'string') return image || undefined;
  if (typeof image === 'object') {
    const obj = image as Record<string, unknown>;
    if (typeof obj.relativePath === 'string' && obj.relativePath) {
      return `${process.env.EXPO_PUBLIC_API_URL}/images/${obj.relativePath}`;
    }
  }
  return undefined;
};

export default function EditSeguradora() {
  const { insurerId } = useLocalSearchParams<{ insurerId: string }>();
  const { getInsurerById, getInsurerByIdRequestStatus, insurerById, updateInsurer } =
    useInsurer();
  const selectedImageRef = useRef<ImagePickerAsset | null>(null);

  useFocusEffect(
    useCallback(() => {
      getInsurerById(insurerId!);
    }, [insurerId]),
  );

  const { control, handleSubmit, setValue } = useForm<UpdateInsurerSchemaProps>({
    values: insurerById
      ? {
          image: resolveImageUri(insurerById.image as unknown) ?? '',
          name: insurerById.name,
          cnpj: formatCpfCnpj(insurerById.cnpj),
          siteUri: insurerById.siteUri ?? '',
          generalConditionsUri: insurerById.generalConditionsUri ?? '',
          phoneNumber: maskPhone(insurerById.phoneNumber.toString()),
          active: insurerById.active,
        }
      : undefined,
    resolver: zodResolver(updateInsurerSchema),
  });

  const onSubmit = (data: UpdateInsurerSchemaProps) => {
    updateInsurer(insurerId!, {
      name: data.name,
      cnpj: data.cnpj.replace(/\D/g, ''),
      siteUri: data.siteUri,
      generalConditionsUri: data.generalConditionsUri || undefined,
      phoneNumber: data.phoneNumber.replace(/\D/g, ''),
      image: selectedImageRef.current ?? undefined,
      active: data.active,
    });
  };

  if (getInsurerByIdRequestStatus.status === 'pending' && !insurerById) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <PrivateScreenTemplate title="Editar Seguradora">
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ gap: 16 }}
      >
        <CustomTitle title="Editar Seguradora" />

        <Controller
          control={control}
          name="active"
          render={({ field: { value, onChange } }) => (
            <ToggleButton value={value} onChange={onChange} />
          )}
        />

        <SelectImageInput
          label="Imagem"
          description="Selecione a imagem da seguradora"
          imageUri={resolveImageUri(insurerById?.image as unknown)}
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
          label="Link condições gerais"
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

        <Button
          text="Salvar"
          onPress={handleSubmit(onSubmit)}
        />
      </KeyboardAwareScrollView>
    </PrivateScreenTemplate>
  );
}
