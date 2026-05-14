import { useBroker } from '@/data/Broker';
import { useAuth } from '@/data/Auth';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import { UserRole } from '@/model/User';
import { CustomText, CustomTitle } from '@/presentation/atomic/atoms';
import {
  FloatingActionButton,
  InputIcon,
} from '@/presentation/atomic/molecules';
import { BrokerCard } from '@/presentation/atomic/organisms';
import ToggleButtons from '@/presentation/atomic/organisms/ToggleButton';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors } from '@/theme';
import { formatCpfCnpj } from '@/utils/formatCpfCnpj';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';

export default function index() {
  const router = useRouter();
  const { sessionUser } = useAuth();
  const isAdmin = sessionUser?.role === UserRole.ADMIN;

  const [searchText, setSearchText] = useState<string>('');
  const [active, setActive] = useState<boolean>(true);

  const { getBrokers } = useBroker();

  const { data, loading, refreshing, loadMore, refresh } = usePaginatedList(
    getBrokers,
    { searchTerm: searchText, active },
    10,
    { getItemId: item => item.id },
  );

  return (
    <PrivateScreenTemplate title="Corretoras">
      <View style={{ gap: 16, flex: 1 }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <CustomTitle title="Corretoras" />
          <CustomText
            fontType="PoppinsMedium"
            style={{ color: colors.primary }}
          >
            {data.length}
          </CustomText>
        </View>

        <InputIcon
          iconName="search"
          placeholder="Buscar corretoras"
          onChangeText={setSearchText}
          value={searchText}
        />

        <View style={styles.statusRow}>
          <CustomText fontType="PoppinsMedium" style={styles.statusLabel}>
            Status
          </CustomText>
          <ToggleButtons value={active} onChange={setActive} />
        </View>

        <FlatList
          data={data}
          showsVerticalScrollIndicator={false}
          keyExtractor={item => item.id}
          numColumns={2}
          columnWrapperStyle={{
            gap: '2%',
            paddingBottom: 8,
          }}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loading && !refreshing ? <ActivityIndicator /> : null
          }
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={refresh} />
          }
          renderItem={({ item }) => (
            <View style={styles.containerBrokerCard}>
              <BrokerCard
                data={{
                  brokerName: item.name,
                  cnpj: formatCpfCnpj(item.cnpj),
                  susep: item.susep,
                  image: item.image,
                }}
                onPress={() => {
                  router.push(`/(private)/(admin)/(tabs)/broker/${item.id}`);
                }}
              />
            </View>
          )}
        />
        {isAdmin && (
          <FloatingActionButton
            iconName="add"
            text="Nova Corretora"
            onPress={() =>
              router.push(`/(private)/(admin)/(tabs)/broker/create-broker`)
            }
          />
        )}
      </View>
    </PrivateScreenTemplate>
  );
}

const styles = StyleSheet.create({
  containerBrokerCard: {
    flex: 1,
    maxWidth: '48%',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusLabel: {
    fontSize: 14,
    color: colors.gray[500],
  },
});
