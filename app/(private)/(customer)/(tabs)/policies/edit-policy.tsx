import { useAuth } from '@/data/Auth';
import { useInsurerPolicy } from '@/data/InsurerPolicy';
import { useInsurer } from '@/data/Insurer';
import { useInsuranceType } from '@/data/InsuranceType';
import { useUser } from '@/data/User';
import { Button, CustomText, CustomTitle } from '@/presentation/atomic/atoms';
import {
  ControlledTextInput,
  ControlledSelectInput,
  SelectOption,
} from '@/presentation/atomic/molecules';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import {
  createInsurerPolicySchema,
  CreateInsurerPolicySchemaProps,
} from '@/presentation/validators';
import { colors, fontFamily, fontSizes, radius } from '@/theme';
import { maskPhone } from '@/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import * as DocumentPicker from 'expo-document-picker';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { ActivityIndicator, StyleSheet, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { MaterialIcons } from '@expo/vector-icons';

const maskDate = (value: string): string =>
  value
    .replace(/\D/g, '')
    .replace(/(\d{2})(\d)/, '$1/$2')
    .replace(/(\d{2})(\d)/, '$1/$2')
    .slice(0, 10);

const toApiDate = (displayDate: string): string => {
  const [day, month, year] = displayDate.split('/');
  return `${year}-${month}-${day}`;
};

const fromApiDate = (apiDate?: string | null): string => {
  if (!apiDate) return '';
  const [year, month, day] = apiDate.split('T')[0].split('-');
  return `${day}/${month}/${year}`;
};

export default function EditPolicy() {
  const { policyId } = useLocalSearchParams<{ policyId: string }>();

  const {
    getInsurerPolicyById,
    insurerPolicyById,
    getInsurerPolicyByIdRequestStatus,
    updateInsurerPolicy,
    updateInsurerPolicyRequestStatus,
  } = useInsurerPolicy();
  const { getInsurers } = useInsurer();
  const { getInsuranceTypes } = useInsuranceType();
  const { sessionUser } = useAuth();
  const { getCustomerById, customerById } = useUser();

  const [insurerOptions, setInsurerOptions] = useState<SelectOption[]>([]);
  const [typeOptions, setTypeOptions] = useState<SelectOption[]>([]);
  const [insurersReady, setInsurersReady] = useState(false);
  const [ready, setReady] = useState(false);
  const policyFileRef = useRef<DocumentPicker.DocumentPickerAsset | null>(null);
  const [policyFileName, setPolicyFileName] = useState<string | null>(null);

  const { control, handleSubmit, reset } = useForm<CreateInsurerPolicySchemaProps>({
    defaultValues: {
      name: '',
      insuranceTypeId: '',
      deadline: '',
      claimPhoneNumber: '',
      attendantPhoneNumber: '',
      botPhoneNumber: '',
      doubtPhoneNumber: '',
      insurerId: '',
    },
    resolver: zodResolver(createInsurerPolicySchema),
  });

  useEffect(() => {
    getInsurerPolicyById(policyId!);
  }, [policyId]);

  useEffect(() => {
    getInsuranceTypes({ page: 0, limit: 100, active: true }).then(res =>
      setTypeOptions(res.content.map(t => ({ value: t.id, label: t.name }))),
    );
  }, []);

  useEffect(() => {
    if (sessionUser?.id) getCustomerById(sessionUser.id);
  }, [sessionUser?.id]);

  useEffect(() => {
    if (!customerById) return;

    if (!customerById.insuranceBrokerage?.id) {
      // Customer has no brokerage link — insurers will be built from the policy itself
      setInsurersReady(true);
      return;
    }

    getInsurers({
      page: 0,
      limit: 100,
      active: true,
      insuranceBrokerageId: customerById.insuranceBrokerage.id,
    })
      .then(res => {
        setInsurerOptions(res.content.map(i => ({ value: i.id, label: i.name })));
        setInsurersReady(true);
      })
      .catch(() => setInsurersReady(true));
  }, [customerById]);

  useEffect(() => {
    if (!insurersReady || !insurerPolicyById || typeOptions.length === 0) return;

    // When no insurer options were loaded (no brokerage), fall back to the policy's own insurer
    if (insurerOptions.length === 0 && insurerPolicyById.insurer) {
      setInsurerOptions([{ value: insurerPolicyById.insurer.id, label: insurerPolicyById.insurer.name }]);
      return;
    }

    if (insurerOptions.length === 0) return;

    reset({
      name: insurerPolicyById.name,
      insuranceTypeId: insurerPolicyById.insuranceType?.id ?? '',
      deadline: fromApiDate(insurerPolicyById.deadline),
      claimPhoneNumber: maskPhone(insurerPolicyById.claimPhoneNumber ?? ''),
      attendantPhoneNumber: maskPhone(insurerPolicyById.attendantPhoneNumber ?? ''),
      botPhoneNumber: maskPhone(insurerPolicyById.botPhoneNumber ?? ''),
      doubtPhoneNumber: maskPhone(insurerPolicyById.doubtPhoneNumber ?? ''),
      insurerId: insurerPolicyById.insurer?.id ?? '',
    });
    setReady(true);
  }, [insurersReady, insurerPolicyById, insurerOptions, typeOptions]);

  const pickDocument = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: [
        'image/*',
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      ],
      copyToCacheDirectory: true,
    });
    if (!result.canceled && result.assets.length > 0) {
      policyFileRef.current = result.assets[0];
      setPolicyFileName(result.assets[0].name);
    }
  };

  const onSubmit = (data: CreateInsurerPolicySchemaProps) => {
    updateInsurerPolicy(policyId!, {
      ...data,
      deadline: toApiDate(data.deadline),
      claimPhoneNumber: data.claimPhoneNumber.replace(/\D/g, ''),
      attendantPhoneNumber: data.attendantPhoneNumber.replace(/\D/g, ''),
      botPhoneNumber: data.botPhoneNumber.replace(/\D/g, ''),
      doubtPhoneNumber: data.doubtPhoneNumber.replace(/\D/g, ''),
      policyFile: policyFileRef.current ?? undefined,
    });
  };

  if (!ready || getInsurerPolicyByIdRequestStatus.status === 'pending') {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <PrivateScreenTemplate title="Editar Apólice">
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ gap: 16 }}
      >
        <CustomTitle title="Editar Apólice" />

        <ControlledTextInput control={control} label="Nome *" name="name" />

        <ControlledSelectInput
          control={control}
          name="insuranceTypeId"
          label="Tipo *"
          options={typeOptions}
          placeholder="Selecione o tipo de apólice"
        />

        <ControlledSelectInput
          control={control}
          name="insurerId"
          label="Seguradora *"
          options={insurerOptions}
          placeholder="Selecione a seguradora"
        />

        <ControlledTextInput
          control={control}
          label="Data de Vencimento * (DD/MM/AAAA)"
          name="deadline"
          keyboardType="number-pad"
          maxLength={10}
          formatText={maskDate}
        />

        <View style={{ gap: 8 }}>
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
        </View>

        <View style={{ gap: 4 }}>
          <CustomText style={{ fontSize: fontSizes.large }}>Apólice (opcional)</CustomText>
          <TouchableOpacity style={styles.fileButton} onPress={pickDocument} activeOpacity={0.7}>
            <MaterialIcons
              name={policyFileName ? 'insert-drive-file' : 'upload-file'}
              size={24}
              color={policyFileName ? colors.primary : colors.gray[500]}
            />
            <CustomText
              style={[
                styles.fileButtonText,
                policyFileName ? { color: colors.primary } : undefined,
              ]}
              numberOfLines={1}
            >
              {policyFileName ?? 'Selecionar arquivo (IMG, PDF, DOC)'}
            </CustomText>
          </TouchableOpacity>
        </View>

        <Button
          text="Salvar"
          onPress={handleSubmit(onSubmit)}
          disabled={updateInsurerPolicyRequestStatus.status === 'pending'}
        />
      </KeyboardAwareScrollView>
    </PrivateScreenTemplate>
  );
}

const styles = StyleSheet.create({
  fileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: radius.sm,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.white,
  },
  fileButtonText: {
    flex: 1,
    fontSize: fontSizes.large,
    fontFamily: fontFamily.poppins.regular,
    color: colors.gray[500],
  },
});
