import { useInsurer } from '@/data/Insurer';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import { CustomText, CustomTitle } from '@/presentation/atomic/atoms';
import { FloatingActionButton, InputIcon } from '@/presentation/atomic/molecules';
import { InsurerCard } from '@/presentation/atomic/organisms';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors, fontSizes } from '@/theme';
import { formatCpfCnpj } from '@/utils/formatCpfCnpj';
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

export default function BrokerInsurers() {
  const router = useRouter();
  const { brokerId } = useLocalSearchParams<{ brokerId: string }>();
  const [searchText, setSearchText] = useState('');
  const [active, setActive] = useState(true);
  const { getInsurers } = useInsurer();

  const { data, loading, refreshing, loadMore, refresh } = usePaginatedList(
    getInsurers,
    { search: searchText, insuranceBrokerageId: brokerId, active },
    10,
    { getItemId: item => item.id },
  );

  return (
    <PrivateScreenTemplate title="Seguradoras">
      <View style={{ gap: 16, flex: 1 }}>
        <CustomTitle title="Seguradoras" />

        <InputIcon
          iconName="search"
          placeholder="Buscar por Nome ou CNPJ"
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
          numColumns={2}
          columnWrapperStyle={{ gap: '2%', paddingBottom: 8 }}
          contentContainerStyle={{ paddingBottom: 80 }}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={
            !loading ? (
              <View style={{ alignItems: 'center', marginTop: 40 }}>
                <CustomText style={{ color: colors.gray[500] }}>
                  Nenhuma seguradora encontrada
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
            <View style={styles.cardWrapper}>
              <InsurerCard
                data={{
                  name: item.name,
                  cnpj: formatCpfCnpj(item.cnpj),
                  image: item.image,
                }}
                onPress={() =>
                  router.push(
                    `/(private)/(admin)/(tabs)/seguradoras/${item.id}`,
                  )
                }
              />
            </View>
          )}
        />
      </View>

      <FloatingActionButton
        iconName="add"
        text="Nova Seguradora"
        onPress={() =>
          router.push(
            `/(private)/(admin)/(tabs)/seguradoras/create-seguradora?insuranceBrokerageId=${brokerId}`,
          )
        }
      />
    </PrivateScreenTemplate>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    flex: 1,
    maxWidth: '48%',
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
});
