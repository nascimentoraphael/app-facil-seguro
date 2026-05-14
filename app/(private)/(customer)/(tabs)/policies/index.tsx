import { useAuth } from '@/data/Auth';
import { useInsurerPolicy } from '@/data/InsurerPolicy';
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

export default function Policies() {
  const router = useRouter();
  const { sessionUser } = useAuth();
  const { getInsurerPolicies } = useInsurerPolicy();
  const [searchText, setSearchText] = useState('');

  const { data, loading, refreshing, loadMore, refresh } = usePaginatedList(
    getInsurerPolicies,
    { search: searchText, userId: sessionUser?.id },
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
              activeOpacity={0.8}
              onPress={() =>
                router.push(`/(private)/(customer)/(tabs)/policies/${item.id}`)
              }
            >
              <CustomText fontType="PoppinsSemiBold" style={styles.policyName}>
                {item.name}
              </CustomText>
            </TouchableOpacity>
          )}
        />

        <FloatingActionButton
          iconName="add"
          text="Nova Apólice"
          onPress={() =>
            router.push('/(private)/(customer)/(tabs)/policies/create-policy')
          }
        />
      </View>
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
  policyName: {
    fontSize: fontSizes.large,
  },
});
