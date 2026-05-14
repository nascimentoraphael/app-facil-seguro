import { useInsurer } from '@/data/Insurer';
import { usePaginatedList } from '@/hooks/usePaginatedList';
import { FloatingActionButton } from '@/presentation/atomic/molecules';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors, fontFamily, fontSizes } from '@/theme';
import { formatCpfCnpj } from '@/utils';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const resolveImageUri = (image: unknown): string | undefined => {
  if (typeof image === 'string') return image || undefined;
  if (image && typeof image === 'object') {
    const obj = image as Record<string, unknown>;
    if (typeof obj.relativePath === 'string' && obj.relativePath) {
      return `${process.env.EXPO_PUBLIC_API_URL}/images/${obj.relativePath}`;
    }
  }
  return undefined;
};

export default function Seguradoras() {
  const router = useRouter();
  const { getInsurers } = useInsurer();
  const [searchText, setSearchText] = useState('');

  const { data, loading, refreshing, loadMore, refresh, totalElements } =
    usePaginatedList(
      getInsurers,
      { search: searchText },
      10,
      { getItemId: item => item.id },
    );

  return (
    <PrivateScreenTemplate title="Seguradoras">
      <View style={styles.body}>
        {/* Search */}
        <View style={styles.searchContainer}>
          <MaterialIcons name="search" size={16} color={colors.placeholder} />
          <TextInput
            style={styles.searchInput}
            placeholder="Nome ou CNPJ"
            placeholderTextColor={colors.placeholder}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        {/* List section */}
        <View style={styles.listSection}>
          {/* Total row */}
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
                  <Text style={styles.emptyText}>
                    Nenhuma seguradora encontrada
                  </Text>
                </View>
              ) : null
            }
            ListFooterComponent={
              loading && !refreshing ? (
                <ActivityIndicator
                  color={colors.primary}
                  style={{ marginTop: 8 }}
                />
              ) : null
            }
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={refresh} />
            }
            numColumns={2}
            columnWrapperStyle={{ gap: '2%' }}
            renderItem={({ item }) => {
              const imageUri = resolveImageUri(item.image);
              return (
                <TouchableOpacity
                  style={styles.card}
                  activeOpacity={0.7}
                  onPress={() => router.push(`/(private)/(admin)/(tabs)/seguradoras/${item.id}`)}
                >
                  {imageUri ? (
                    <Image
                      source={{ uri: imageUri }}
                      style={styles.cardImage}
                      resizeMode="cover"
                    />
                  ) : (
                    <View style={styles.cardImagePlaceholder}>
                      <MaterialIcons
                        name="shield"
                        size={32}
                        color={colors.gray[300]}
                      />
                    </View>
                  )}
                  <View style={styles.cardInfo}>
                    <Text style={styles.cardName} numberOfLines={1}>
                      {item.name}
                    </Text>
                    <Text style={styles.cardCnpj} numberOfLines={1}>
                      CNPJ: {formatCpfCnpj(item.cnpj)}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </View>

      <FloatingActionButton
        iconName="add"
        text="Nova Seguradora"
        onPress={() =>
          router.push(
            '/(private)/(admin)/(tabs)/seguradoras/create-seguradora',
          )
        }
      />
    </PrivateScreenTemplate>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    gap: 24,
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
    flex: 1,
    maxWidth: '49%',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  cardImage: {
    width: '100%',
    aspectRatio: 1,
  },
  cardImagePlaceholder: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: colors.gray[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    gap: 2,
    padding: 10,
  },
  cardName: {
    fontSize: fontSizes.xlarge,
    fontFamily: fontFamily.poppins.semiBold,
    color: '#5d5d5d',
    lineHeight: 24,
  },
  cardCnpj: {
    fontSize: fontSizes.medium,
    fontFamily: fontFamily.poppins.medium,
    color: '#5d5d5d',
    lineHeight: 18,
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
