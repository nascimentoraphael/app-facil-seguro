import { useRoadMap } from '@/data';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import { CustomTitle } from '@/presentation/atomic/atoms';
import {
  FloatingActionButton,
  InputIcon,
} from '@/presentation/atomic/molecules';
import InfoProgressCard from '@/presentation/atomic/molecules/InfoProgressCard';
import { RoadMapCard } from '@/presentation/atomic/organisms';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  View,
} from 'react-native';

export default function RoadMaps() {
  const router = useRouter();

  const [searchText, setSearchText] = useState<string>('');

  const { getRoadMaps } = useRoadMap();

  const { data, loading, refreshing, loadMore, refresh } = usePaginatedList(
    getRoadMaps,
    { searchTerm: searchText },
    10,
    { getItemId: item => item.id },
  );

  return (
    <PrivateScreenTemplate title="Roteiros">
      <View style={{ gap: 16, flex: 1 }}>
        <CustomTitle title="Agência" />
        <InfoProgressCard
          progressPct={0}
          title="Limite de Roteiros"
          subtitle="Roteiros"
          rightText="-/-"
        />

        <InputIcon
          iconName="search"
          placeholder="N° Roteiro ou Nome do Cliente"
          onChangeText={setSearchText}
          value={searchText}
        />

        <FlatList
          data={data}
          showsVerticalScrollIndicator={false}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingBottom: 80, gap: 8 }}
          renderItem={({ item }) => (
            <RoadMapCard
              onPress={() =>
                router.push(
                  `/(private)/(collaborator)/(tabs)/(roadmap)/${item.id}`,
                )
              }
              data={{
                clientName: item.clientName,
                createdAt: item.createdAt,
                roadMapNumber: item.code,
              }}
            />
          )}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loading && !refreshing ? <ActivityIndicator /> : null
          }
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={refresh} />
          }
        />
        <FloatingActionButton
          iconName="add"
          text="Novo Roteiro"
          onPress={() =>
            router.push(
              '/(private)/(collaborator)/(tabs)/(roadmap)/create-roadmap',
            )
          }
        />
      </View>
    </PrivateScreenTemplate>
  );
}
