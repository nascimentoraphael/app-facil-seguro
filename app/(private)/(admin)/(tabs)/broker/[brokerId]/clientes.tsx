import { useUser } from '@/data/User';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import { CustomText, CustomTitle } from '@/presentation/atomic/atoms';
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

export default function BrokerClientes() {
  const { brokerId } = useLocalSearchParams<{ brokerId: string }>();
  const { getCustomers } = useUser();
  const router = useRouter();
  const [searchText, setSearchText] = useState('');

  const { data, loading, refreshing, loadMore, refresh } = usePaginatedList(
    getCustomers,
    { search: searchText, insuranceBrokerageId: brokerId },
    10,
    { getItemId: item => item.id },
  );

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
              onPress={() =>
                router.push(
                  `/(private)/(admin)/(tabs)/broker/${brokerId}/cliente/${item.id}`,
                )
              }
            >
              <CustomText fontType="PoppinsSemiBold" style={styles.name} numberOfLines={1}>
                {item.name}
              </CustomText>
            </TouchableOpacity>
          )}
        />
      </View>

      <FloatingActionButton
        iconName="add"
        text="Novo Cliente"
        onPress={() =>
          router.push(
            `/(private)/(admin)/(tabs)/broker/${brokerId}/novo-cliente`,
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
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  name: {
    fontSize: fontSizes.large,
  },
});
