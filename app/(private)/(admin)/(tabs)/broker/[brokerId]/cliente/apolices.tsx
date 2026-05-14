import { useInsurerPolicy } from '@/data/InsurerPolicy';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import { CustomText, CustomTitle } from '@/presentation/atomic/atoms';
import { MaterialIcons } from '@expo/vector-icons';
import { FloatingActionButton, InputIcon } from '@/presentation/atomic/molecules';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors, fontSizes } from '@/theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

const formatDeadline = (deadline: string) => {
  try {
    const [year, month, day] = deadline.split('T')[0].split('-').map(Number);
    const d = new Date(year, month - 1, day);
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  } catch {
    return deadline;
  }
};

export default function ClienteApolices() {
  const { brokerId, clienteId } = useLocalSearchParams<{
    brokerId: string;
    clienteId: string;
  }>();
  const router = useRouter();
  const { getInsurerPolicies } = useInsurerPolicy();
  const [searchText, setSearchText] = useState('');

  const { data, loading, refreshing, loadMore, refresh } = usePaginatedList(
    getInsurerPolicies,
    { search: searchText, userId: clienteId, limit: 10, page: 0 },
    10,
    { getItemId: item => item.id },
  );

  return (
    <PrivateScreenTemplate title="Apólices">
      <View style={{ gap: 16, flex: 1 }}>
        <View style={styles.header}>
          <CustomTitle title="Apólices" />
          <CustomText fontType="PoppinsMedium" style={{ color: colors.primary }}>
            {data.length}
          </CustomText>
        </View>

        <InputIcon
          iconName="search"
          placeholder="Buscar apólices"
          onChangeText={setSearchText}
          value={searchText}
        />

        <FlatList
          data={data}
          showsVerticalScrollIndicator={false}
          keyExtractor={item => item.id}
          contentContainerStyle={{ gap: 12, paddingBottom: 80 }}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={
            !loading ? (
              <View style={styles.empty}>
                <CustomText style={{ color: colors.gray[500] }}>
                  Nenhuma apólice encontrada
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
              style={styles.card}
              activeOpacity={0.7}
              onPress={() =>
                router.push(
                  `/(private)/(admin)/(tabs)/broker/${brokerId}/cliente/apolice/${item.id}`,
                )
              }
            >
              <View style={styles.cardHeader}>
                <CustomText
                  fontType="PoppinsSemiBold"
                  style={styles.policyName}
                  numberOfLines={1}
                >
                  {item.name}
                </CustomText>
                {item.insuranceType?.name && (
                  <View style={styles.typeBadge}>
                    <CustomText style={styles.typeText}>
                      {item.insuranceType.name}
                    </CustomText>
                  </View>
                )}
              </View>
              {item.deadline && (
                <CustomText style={styles.deadline}>
                  Vencimento: {formatDeadline(item.deadline)}
                </CustomText>
              )}
              <View style={styles.detailRow}>
                <MaterialIcons name="chevron-right" size={16} color={colors.gray[300]} />
                <CustomText style={styles.detailText}>Ver detalhes</CustomText>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>

      <FloatingActionButton
        iconName="add"
        text="Nova Apólice"
        onPress={() =>
          router.push(
            `/(private)/(admin)/(tabs)/broker/${brokerId}/cliente/nova-apolice?clienteId=${clienteId}`,
          )
        }
      />
    </PrivateScreenTemplate>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  empty: {
    alignItems: 'center',
    marginTop: 40,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  policyName: {
    fontSize: fontSizes.large,
    flex: 1,
  },
  typeBadge: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  typeText: {
    color: colors.white,
    fontSize: fontSizes.small,
  },
  deadline: {
    fontSize: fontSizes.small,
    color: colors.gray[500],
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: 2,
  },
  detailText: {
    fontSize: fontSizes.small,
    color: colors.gray[300],
  },
});
