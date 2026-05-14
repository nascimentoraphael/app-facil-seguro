import { useUser } from '@/data/User';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import { GetInsurerPoliciesResponse, InsurerPolicy, InsurerPolicyType } from '@/model/InsurerPolicy';
import { CustomerUser } from '@/model/User';
import { api } from '@/service';
import { CustomText, CustomTitle } from '@/presentation/atomic/atoms';
import { InfoLine, InputIcon } from '@/presentation/atomic/molecules';
import { BaseModal } from '@/presentation/atomic/organisms';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors, fontSizes } from '@/theme';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { useModal } from '@/hooks/useModal';

const POLICY_TYPE_LABELS: Record<InsurerPolicyType, string> = {
  [InsurerPolicyType.LIFE]: 'Vida',
  [InsurerPolicyType.AUTOMOBILE]: 'Automóvel',
  [InsurerPolicyType.RESIDENTIAL]: 'Residencial',
  [InsurerPolicyType.BUSINESS]: 'Empresarial',
  [InsurerPolicyType.HEALTH]: 'Saúde',
};

export default function Clientes() {
  const { getCustomers } = useUser();
  const { isOpen, openModal, closeModal } = useModal();
  const [searchText, setSearchText] = useState('');
  const [active, setActive] = useState<boolean>(true);
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerUser | null>(null);
  const [policies, setPolicies] = useState<InsurerPolicy[]>([]);
  const [loadingPolicies, setLoadingPolicies] = useState(false);
  const [policiesError, setPoliciesError] = useState<string | null>(null);

  const { data, loading, refreshing, loadMore, refresh } = usePaginatedList(
    getCustomers,
    { search: searchText, enabled: active },
    10,
    { getItemId: item => item.id },
  );

  const handleSelectCustomer = async (customer: CustomerUser) => {
    setSelectedCustomer(customer);
    setPolicies([]);
    setPoliciesError(null);
    openModal();
    setLoadingPolicies(true);
    try {
      const response = await api.get<GetInsurerPoliciesResponse>('/insurance-policies', {
        params: { userId: customer.id, page: 1, limit: 100 },
        validateStatus: status => status < 500,
      });
      if (response.status === 403) {
        setPoliciesError('Sem permissão para visualizar apólices deste cliente.');
      } else if (response.status !== 200) {
        setPoliciesError('Erro ao carregar apólices.');
      } else {
        setPolicies(response.data.data);
      }
    } catch {
      setPoliciesError('Erro ao carregar apólices.');
    } finally {
      setLoadingPolicies(false);
    }
  };

  const handleCloseModal = () => {
    closeModal();
    setSelectedCustomer(null);
    setPolicies([]);
    setPoliciesError(null);
  };

  return (
    <PrivateScreenTemplate title="Clientes">
      <View style={{ gap: 16, flex: 1 }}>
        <View style={styles.header}>
          <CustomTitle title="Clientes" />
          <CustomText fontType="PoppinsMedium" style={{ color: colors.primary }}>
            {data.length}
          </CustomText>
        </View>

        <InputIcon
          iconName="search"
          placeholder="Buscar clientes"
          onChangeText={setSearchText}
          value={searchText}
        />

        <View style={styles.toggleRow}>
          <TouchableOpacity
            style={[styles.toggleBtn, active && styles.toggleBtnActive]}
            onPress={() => setActive(true)}
            activeOpacity={0.8}
          >
            <CustomText
              fontType={active ? 'PoppinsSemiBold' : 'PoppinsRegular'}
              style={[styles.toggleBtnText, active && styles.toggleBtnTextActive]}
            >
              Ativo
            </CustomText>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, !active && styles.toggleBtnActive]}
            onPress={() => setActive(false)}
            activeOpacity={0.8}
          >
            <CustomText
              fontType={!active ? 'PoppinsSemiBold' : 'PoppinsRegular'}
              style={[styles.toggleBtnText, !active && styles.toggleBtnTextActive]}
            >
              Inativo
            </CustomText>
          </TouchableOpacity>
        </View>

        <CustomText fontType="PoppinsMedium" style={styles.totalText}>
          Total: {data.length}
        </CustomText>

        <FlatList
          data={data}
          showsVerticalScrollIndicator={false}
          keyExtractor={item => item.id}
          contentContainerStyle={{ gap: 12, paddingBottom: 16 }}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={
            !loading ? (
              <View style={styles.empty}>
                <CustomText style={{ color: colors.gray[500] }}>
                  Nenhum cliente encontrado
                </CustomText>
              </View>
            ) : null
          }
          ListFooterComponent={
            loading && !refreshing ? (
              <ActivityIndicator color={colors.primary} />
            ) : null
          }
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={refresh} />
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.card}
              onPress={() => handleSelectCustomer(item)}
            >
              <CustomText fontType="PoppinsSemiBold" style={styles.name} numberOfLines={1}>
                {item.name}
              </CustomText>
              {item.insurerName ? (
                <CustomText style={styles.insurerText} numberOfLines={1}>
                  {item.insurerName}
                </CustomText>
              ) : null}
            </TouchableOpacity>
          )}
        />
      </View>

      <BaseModal
        visible={isOpen}
        onRequestClose={handleCloseModal}
      >
        <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 500 }}>
          <View style={styles.dashedBox}>
            <CustomText fontType="PoppinsBold" style={styles.modalTitle}>
              {selectedCustomer?.name ?? ''}
            </CustomText>

            <View style={styles.modalDivider} />

            <CustomText fontType="PoppinsSemiBold" style={styles.sectionTitle}>
              Apólices
            </CustomText>

            {loadingPolicies && (
              <ActivityIndicator color={colors.primary} style={{ marginTop: 8 }} />
            )}

            {!loadingPolicies && policiesError && (
              <CustomText style={{ color: colors.red[200], textAlign: 'center' }}>
                {policiesError}
              </CustomText>
            )}

            {!loadingPolicies && !policiesError && policies.length === 0 && (
              <CustomText style={styles.emptyPolicies}>
                Nenhuma apólice encontrada
              </CustomText>
            )}

            {!loadingPolicies && !policiesError && policies.map(policy => (
              <View key={policy.id} style={styles.policyCard}>
                <View style={styles.policyHeader}>
                  <CustomText fontType="PoppinsSemiBold" style={styles.policyName} numberOfLines={1}>
                    {policy.name}
                  </CustomText>
                  <View style={styles.badge}>
                    <CustomText fontType="PoppinsMedium" style={styles.badgeText}>
                      {POLICY_TYPE_LABELS[policy.type]}
                    </CustomText>
                  </View>
                </View>
                <InfoLine
                  title="Validade"
                  content={format(new Date(policy.deadline), 'dd/MM/yyyy', { locale: ptBR })}
                />
              </View>
            ))}
          </View>
        </ScrollView>

        <View style={styles.modalActions}>
          <TouchableOpacity style={styles.closeBtn} onPress={handleCloseModal} activeOpacity={0.8}>
            <CustomText fontType="PoppinsSemiBold" style={styles.closeBtnText}>
              Fechar
            </CustomText>
          </TouchableOpacity>
        </View>
      </BaseModal>
    </PrivateScreenTemplate>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  toggleRow: {
    flexDirection: 'row',
    gap: 8,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  toggleBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  toggleBtnText: {
    fontSize: fontSizes.medium,
    color: colors.gray[500],
  },
  toggleBtnTextActive: {
    color: colors.white,
  },
  totalText: {
    fontSize: fontSizes.medium,
    color: colors.gray[500],
  },
  empty: {
    alignItems: 'center',
    marginTop: 40,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    gap: 4,
  },
  name: {
    fontSize: fontSizes.large,
  },
  insurerText: {
    fontSize: fontSizes.small,
    color: colors.gray[500],
  },
  dashedBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#4da3ff',
    paddingHorizontal: 16,
    paddingVertical: 18,
    gap: 12,
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: fontSizes.xxlarge,
    color: '#123d7a',
    textAlign: 'center',
  },
  modalDivider: {
    height: 1,
    backgroundColor: '#4da3ff',
    opacity: 0.3,
  },
  sectionTitle: {
    fontSize: fontSizes.large,
    color: '#123d7a',
  },
  emptyPolicies: {
    color: colors.gray[500],
    textAlign: 'center',
    fontSize: fontSizes.medium,
  },
  policyCard: {
    borderWidth: 1,
    borderColor: '#4da3ff',
    borderRadius: 6,
    padding: 10,
    gap: 6,
  },
  policyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  policyName: {
    flex: 1,
    fontSize: fontSizes.small,
    color: '#123d7a',
  },
  badge: {
    backgroundColor: '#123d7a',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    color: colors.white,
    fontSize: fontSizes.xsmall,
  },
  modalActions: {
    flexDirection: 'row',
  },
  closeBtn: {
    flex: 1,
    height: 42,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#123d7a',
    backgroundColor: '#123d7a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontSize: fontSizes.xlarge,
    color: colors.white,
  },
});
