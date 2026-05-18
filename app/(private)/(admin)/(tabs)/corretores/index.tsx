import { useUser } from '@/data/User';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import { FloatingActionButton } from '@/presentation/atomic/molecules';
import ToggleButton from '@/presentation/atomic/organisms/ToggleButton';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors, fontFamily, fontSizes } from '@/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function Corretores() {
  const router = useRouter();
  const { getInsuranceBrokers } = useUser();
  const [searchText, setSearchText] = useState('');
  const [active, setActive] = useState(true);

  const { data, loading, refreshing, loadMore, refresh, totalElements } =
    usePaginatedList(
      getInsuranceBrokers,
      { search: searchText, active },
      10,
      { getItemId: item => item.id },
    );

  return (
    <PrivateScreenTemplate title="Corretores">
      <View style={styles.body}>
        <View style={styles.searchContainer}>
          <MaterialIcons name="search" size={16} color={colors.placeholder} />
          <TextInput
            style={styles.searchInput}
            placeholder="Nome ou SUSEP"
            placeholderTextColor={colors.placeholder}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Status</Text>
          <ToggleButton value={active} onChange={setActive} />
        </View>

        <View style={styles.listSection}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalCount}>{totalElements}</Text>
          </View>

          <FlatList
            data={data}
            showsVerticalScrollIndicator={false}
            keyExtractor={item => item.id}
            contentContainerStyle={{ gap: 8, paddingBottom: 80 }}
            onEndReached={loadMore}
            onEndReachedThreshold={0.5}
            ListEmptyComponent={
              !loading ? (
                <View style={styles.empty}>
                  <Text style={styles.emptyText}>Nenhum corretor encontrado</Text>
                </View>
              ) : null
            }
            ListFooterComponent={
              loading && !refreshing ? (
                <ActivityIndicator color={colors.primary} style={{ marginTop: 8 }} />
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
                  router.push(`/(private)/(admin)/(tabs)/corretores/${item.id}`)
                }
              >
                <View style={styles.cardInfo}>
                  <Text style={styles.cardName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  {item.sensitiveUserData?.susep ? (
                    <Text style={styles.cardSusep}>
                      SUSEP {item.sensitiveUserData.susep}
                    </Text>
                  ) : item.sensitiveUserData?.email ? (
                    <Text style={styles.cardSusep}>
                      {item.sensitiveUserData.email}
                    </Text>
                  ) : null}
                </View>
                <View style={styles.chevron} />
              </TouchableOpacity>
            )}
          />
        </View>
      </View>

      <FloatingActionButton
        iconName="add"
        text="Novo Corretor"
        onPress={() =>
          router.push('/(private)/(admin)/(tabs)/corretores/create-corretor')
        }
      />
    </PrivateScreenTemplate>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    gap: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.white,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSizes.xlarge,
    fontFamily: fontFamily.poppins.regular,
    color: '#5d5d5d',
    padding: 0,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusLabel: {
    fontSize: fontSizes.xlarge,
    fontFamily: fontFamily.poppins.medium,
    color: colors.gray[500],
  },
  listSection: {
    flex: 1,
    gap: 8,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    height: 24,
  },
  totalLabel: {
    flex: 1,
    fontSize: fontSizes.xlarge,
    fontFamily: fontFamily.poppins.bold,
    color: colors.primary,
    lineHeight: 24,
  },
  totalCount: {
    fontSize: fontSizes.xlarge,
    fontFamily: fontFamily.poppins.bold,
    color: colors.primary,
    lineHeight: 24,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  cardInfo: {
    flex: 1,
    gap: 2,
    minWidth: 0,
  },
  cardName: {
    fontSize: fontSizes.xlarge,
    fontFamily: fontFamily.poppins.semiBold,
    color: '#5d5d5d',
    lineHeight: 24,
  },
  cardSusep: {
    fontSize: fontSizes.medium,
    fontFamily: fontFamily.poppins.medium,
    color: '#5d5d5d',
    lineHeight: 18,
  },
  chevron: {
    width: 7,
    height: 7,
    borderTopWidth: 1.5,
    borderRightWidth: 1.5,
    borderColor: '#d0d7de',
    transform: [{ rotate: '45deg' }],
    marginRight: 2,
  },
  empty: {
    alignItems: 'center',
    marginTop: 40,
  },
  emptyText: {
    fontSize: fontSizes.large,
    fontFamily: fontFamily.poppins.regular,
    color: colors.gray[500],
  },
});
