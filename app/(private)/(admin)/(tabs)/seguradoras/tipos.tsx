import { useInsuranceType } from '@/data/InsuranceType';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import { CustomText, CustomTitle } from '@/presentation/atomic/atoms';
import { FloatingActionButton, InputIcon } from '@/presentation/atomic/molecules';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors, fontSizes } from '@/theme';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

export default function TiposSeguros() {
  const router = useRouter();
  const { getInsuranceTypes } = useInsuranceType();
  const [searchText, setSearchText] = useState('');

  const { data, loading, refreshing, loadMore, refresh } = usePaginatedList(
    getInsuranceTypes,
    { search: searchText, page: 0, limit: 10 },
    10,
    { getItemId: item => item.id },
  );

  return (
    <PrivateScreenTemplate title="Tipos de Seguro">
      <View style={{ gap: 16, flex: 1 }}>
        <View style={styles.header}>
          <CustomTitle title="Tipos de Seguro" />
          <CustomText fontType="PoppinsMedium" style={{ color: colors.primary }}>
            {data.length}
          </CustomText>
        </View>

        <InputIcon
          iconName="search"
          placeholder="Buscar tipos"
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
                  Nenhum tipo encontrado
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
                  `/(private)/(admin)/(tabs)/seguradoras/tipo-detalhe?tipoId=${item.id}`,
                )
              }
            >
              <View style={styles.cardRow}>
                <CustomText fontType="PoppinsSemiBold" style={styles.typeName}>
                  {item.name}
                </CustomText>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: item.active ? colors.primary : colors.gray[300] },
                  ]}
                >
                  <CustomText style={styles.statusText}>
                    {item.active ? 'Ativo' : 'Inativo'}
                  </CustomText>
                </View>
              </View>
            </TouchableOpacity>
          )}
        />
      </View>

      <FloatingActionButton
        iconName="add"
        text="Novo Tipo"
        onPress={() =>
          router.push('/(private)/(admin)/(tabs)/seguradoras/nova-tipo')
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
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  typeName: {
    fontSize: fontSizes.large,
    flex: 1,
  },
  statusBadge: {
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  statusText: {
    color: colors.white,
    fontSize: fontSizes.small,
  },
});
