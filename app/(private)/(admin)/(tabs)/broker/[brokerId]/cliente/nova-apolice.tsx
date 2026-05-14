import { useInsurerPolicy } from '@/data/InsurerPolicy';
import { useInsurer } from '@/data/Insurer';
import { useInsuranceType } from '@/data/InsuranceType';
import { useAuth } from '@/data/Auth';
import { useUser } from '@/data/User';
import { UserRole } from '@/model/User';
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
import { StyleSheet, TouchableOpacity, View } from 'react-native';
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

export default function NovaApolice() {
  const { brokerId, clienteId } = useLocalSearchParams<{
    brokerId: string;
    clienteId: string;
  }>();
  const { createInsurerPolicy, createInsurerPolicyRequestStatus } = useInsurerPolicy();
  const { getInsurers } = useInsurer();
  const { getInsuranceTypes } = useInsuranceType();
  const { sessionUser } = useAuth();
  const { getInsuranceBrokerById } = useUser();

  const [insurerOptions, setInsurerOptions] = useState<SelectOption[]>([]);
  const [typeOptions, setTypeOptions] = useState<SelectOption[]>([]);
  const policyFileRef = useRef<DocumentPicker.DocumentPickerAsset | null>(null);
  const [policyFileName, setPolicyFileName] = useState<string | null>(null);

  useEffect(() => {
    getInsuranceTypes({ page: 0, limit: 100, active: true }).then(res =>
      setTypeOptions(res.content.map(t => ({ value: t.id, label: t.name }))),
    );
  }, []);

  useEffect(() => {
    const loadInsurers = async () => {
      let insuranceBrokerageId = brokerId;
      if (sessionUser?.role === UserRole.INSURANCE_BROKER && sessionUser.id) {
        const brokerData = await getInsuranceBrokerById(sessionUser.id);
        insuranceBrokerageId = brokerData?.insuranceBrokerages?.[0]?.id ?? brokerId;
      }
      getInsurers({ page: 0, limit: 100, active: true, insuranceBrokerageId }).then(
        res => setInsurerOptions(res.content.map(i => ({ value: i.id, label: i.name }))),
      );
    };
    loadInsurers();
  }, [brokerId, sessionUser?.role]);

  const { control, handleSubmit } = useForm<CreateInsurerPolicySchemaProps>({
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
    createInsurerPolicy({
      ...data,
      deadline: toApiDate(data.deadline),
      claimPhoneNumber: data.claimPhoneNumber.replace(/\D/g, ''),
      attendantPhoneNumber: data.attendantPhoneNumber.replace(/\D/g, ''),
      botPhoneNumber: data.botPhoneNumber.replace(/\D/g, ''),
      doubtPhoneNumber: data.doubtPhoneNumber.replace(/\D/g, ''),
      userId: clienteId!,
      policyFile: policyFileRef.current ?? undefined,
    });
  };

  return (
    <PrivateScreenTemplate title="Nova Apólice">
      <KeyboardAwareScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{ gap: 16 }}
      >
        <CustomTitle title="Nova Apólice" />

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
          text="Cadastrar"
          onPress={handleSubmit(onSubmit)}
          disabled={createInsurerPolicyRequestStatus.status === 'pending'}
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
