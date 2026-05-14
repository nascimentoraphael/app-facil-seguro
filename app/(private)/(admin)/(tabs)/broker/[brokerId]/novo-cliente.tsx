import { useUser } from '@/data/User';
import { Button, CustomText, CustomTitle } from '@/presentation/atomic/atoms';
import { ConfirmModal } from '@/presentation/atomic/organisms';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors, fontFamily, fontSizes } from '@/theme';
import { maskCPF } from '@/utils';
import { MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';

export default function NovoCliente() {
  const { brokerId } = useLocalSearchParams<{ brokerId: string }>();
  const { getCustomers, getCustomerById, linkCustomerToBrokerage } = useUser();
  const router = useRouter();

  const [cpf, setCpf] = useState('');
  const [searching, setSearching] = useState(false);
  const [foundName, setFoundName] = useState<string | null>(null);
  const [foundEmail, setFoundEmail] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [linking, setLinking] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const digits = cpf.replace(/\D/g, '');

    if (digits.length < 11) {
      setFoundName(null);
      setFoundEmail(null);
      setNotFound(false);
      setSearching(false);
      return;
    }

    setSearching(true);
    setFoundName(null);
    setFoundEmail(null);
    setNotFound(false);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      try {
        const result = await getCustomers({ search: digits, page: 0, limit: 1 });
        if (result.content.length > 0) {
          const customer = result.content[0];
          setFoundName(customer.name);

          // Busca detalhes para obter o e-mail (necessário para vincular)
          const details = await getCustomerById(customer.id);
          setFoundEmail(details?.sensitiveUserData?.email ?? null);
          setNotFound(false);
        } else {
          setFoundName(null);
          setFoundEmail(null);
          setNotFound(true);
        }
      } catch {
        setFoundName(null);
        setFoundEmail(null);
        setNotFound(true);
      } finally {
        setSearching(false);
      }
    }, 600);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [cpf]);

  const handleLink = async () => {
    if (!foundEmail || !brokerId) return;
    setLinking(true);
    const result = await linkCustomerToBrokerage(brokerId, foundEmail);
    setLinking(false);
    setShowLinkModal(false);
    if (result.success) {
      router.back();
    } else if (result.alreadyLinked) {
      Alert.alert(
        'Cliente já vinculado',
        'Este cliente já está vinculado a esta corretora.',
      );
    } else {
      Alert.alert('Erro', 'Não foi possível vincular o cliente. Tente novamente.');
    }
  };

  return (
    <PrivateScreenTemplate title="Novo Cliente">
      <ConfirmModal
        isVisible={showLinkModal}
        title="Deseja vincular este usuário à corretora?"
        confirmText="Vincular"
        deniedText="Cancelar"
        isLoading={linking}
        onPressConfirm={handleLink}
        onPressDenied={() => setShowLinkModal(false)}
      />

      <View style={styles.container}>
        <CustomTitle title="Buscar por CPF" />

        <View style={styles.inputWrapper}>
          <MaterialIcons name="search" size={20} color={colors.placeholder} />
          <TextInput
            style={styles.input}
            placeholder="000.000.000-00"
            placeholderTextColor={colors.placeholder}
            keyboardType="number-pad"
            value={cpf}
            onChangeText={text => setCpf(maskCPF(text))}
            maxLength={14}
          />
        </View>

        {searching && (
          <ActivityIndicator color={colors.primary} style={{ marginTop: 16 }} />
        )}

        {!searching && foundName && (
          <View style={styles.foundSection}>
            <View style={styles.foundCard}>
              <MaterialIcons name="person" size={20} color={colors.primary} />
              <CustomText fontType="PoppinsSemiBold" style={styles.foundName}>
                {foundName}
              </CustomText>
            </View>
            <Button
              text="Vincular à corretora"
              onPress={() => setShowLinkModal(true)}
              disabled={!foundEmail}
            />
          </View>
        )}

        {!searching && notFound && (
          <View style={styles.notFoundContainer}>
            <CustomText style={styles.notFoundText}>
              Nenhum usuário encontrado para este CPF.
            </CustomText>
            <Button
              text="Cadastrar Cliente"
              onPress={() =>
                router.push(
                  `/(private)/(admin)/(tabs)/broker/${brokerId}/cadastrar-cliente?cpf=${encodeURIComponent(cpf)}`,
                )
              }
            />
          </View>
        )}
      </View>
    </PrivateScreenTemplate>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
  },
  input: {
    flex: 1,
    fontSize: fontSizes.xlarge,
    fontFamily: fontFamily.poppins.regular,
    color: '#5d5d5d',
    padding: 0,
  },
  foundSection: {
    gap: 12,
  },
  foundCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 8,
    padding: 16,
    backgroundColor: colors.white,
  },
  foundName: {
    fontSize: fontSizes.large,
    color: colors.primary,
    flex: 1,
  },
  notFoundContainer: {
    gap: 16,
  },
  notFoundText: {
    fontSize: fontSizes.large,
    color: colors.gray[500],
    textAlign: 'center',
  },
});
