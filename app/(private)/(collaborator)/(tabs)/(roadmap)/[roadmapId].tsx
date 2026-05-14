import { useRoadMap } from '@/data';
import { useAuth } from '@/data/Auth';
import {
  Accordion,
  CustomText,
  CustomTitle,
  IconButton,
} from '@/presentation/atomic/atoms';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors, fontSizes } from '@/theme';
import { formatDateToBR } from '@/utils/formatDateToBR';
import { MaterialIcons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system';
import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import * as Sharing from 'expo-sharing';
import { useCallback } from 'react';
import { ActivityIndicator, Alert, ScrollView, View } from 'react-native';

export default function RoadMap() {
  const { session } = useAuth();

  // const { openExcel } = useOpenRoadmapExcel();

  const { roadmapId } = useLocalSearchParams<{ roadmapId: string }>();

  const { getRoadMapById, getRoadMapByIdRequestStatus, roadMapById } =
    useRoadMap();

  useFocusEffect(
    useCallback(() => {
      getRoadMapById(roadmapId);
    }, [roadmapId]),
  );

  const handleDownloadAndShare = async () => {
    try {
      const fileUri =
        FileSystem.documentDirectory + `roadmap-${roadmapId}.xlsx`;
      const downloadUrl = `${process.env.EXPO_PUBLIC_API_URL}road-maps/${roadmapId}/xlsx`;

      // 1. Baixar o arquivo
      const downloadResult = await FileSystem.downloadAsync(
        downloadUrl,
        fileUri,
        {
          headers: {
            Authorization: `Bearer ${session}`,
            Accept: '*/*',
          },
        },
      );

      // 2. Verifica se o dispositivo pode compartilhar
      if (!(await Sharing.isAvailableAsync())) {
        Alert.alert(
          'Compartilhamento indisponível',
          'Este dispositivo não suporta o compartilhamento de arquivos.',
        );
        return;
      }

      // 3. Compartilhar
      await Sharing.shareAsync(downloadResult.uri, {
        mimeType:
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        dialogTitle: 'Compartilhar Excel',
      });
    } catch (error) {
      console.error('Erro ao baixar ou compartilhar o arquivo:', error);
      Alert.alert('Erro', 'Não foi possível compartilhar o arquivo.');
    }
  };

  if (getRoadMapByIdRequestStatus.status === 'pending') {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <PrivateScreenTemplate title="Roteiro">
      <ScrollView
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 8 }}
      >
        <View
          style={{
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        >
          <CustomText
            fontType="PoppinsMedium"
            style={{ color: colors.primary, fontSize: fontSizes.xlarge }}
          >
            Detalhes do Roteiro
          </CustomText>
          <IconButton
            iconColor={colors.primary}
            iconName="share"
            onPress={() => handleDownloadAndShare()}
          />
        </View>
        <View
          style={{
            width: '100%',
            alignItems: 'center',
            flexDirection: 'row',
          }}
        >
          <View style={{ flex: 1, alignItems: 'flex-start' }}>
            <CustomText fontType="PoppinsSemiBold">Data Inicial</CustomText>
            <CustomText>{formatDateToBR(roadMapById?.initialDate!)}</CustomText>
          </View>
          <View style={{ flex: 1, alignItems: 'flex-start' }}>
            <CustomText fontType="PoppinsSemiBold">Data Final</CustomText>
            <CustomText>{formatDateToBR(roadMapById?.endDate!)}</CustomText>
          </View>
        </View>
        <CustomText>Dias de Viagem: {roadMapById?.days}</CustomText>

        <View style={{ alignItems: 'flex-start' }}>
          <CustomText fontType="PoppinsSemiBold">Nome do Cliente</CustomText>
          <CustomText>{roadMapById?.clientName}</CustomText>
        </View>
        <View style={{ alignItems: 'flex-start' }}>
          <CustomText fontType="PoppinsSemiBold">Orçamento</CustomText>
          <CustomText>
            {new Intl.NumberFormat('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            }).format(roadMapById?.budget!)}
          </CustomText>
        </View>
        <View style={{ alignItems: 'flex-start' }}>
          <CustomText fontType="PoppinsSemiBold">
            Quantidade de Pessoas
          </CustomText>
          <CustomText>{roadMapById?.partySize}</CustomText>
        </View>
        <View style={{ alignItems: 'flex-start' }}>
          <CustomText fontType="PoppinsSemiBold">Natureza da Viagem</CustomText>
          <CustomText>{roadMapById?.purpose}</CustomText>
        </View>

        {roadMapById?.note && (
          <View style={{ alignItems: 'flex-start' }}>
            <CustomText fontType="PoppinsSemiBold">Observação</CustomText>
            <CustomText>{roadMapById.note}</CustomText>
          </View>
        )}
        <CustomTitle title="Sugestões de Roteiros" />
        {roadMapById?.generatedRoadMap.days.map((day, index) => (
          <Accordion key={`${day.day}-${index}`} title={day.day}>
            <View style={{ gap: 4 }}>
              <View style={{ gap: 4, flexDirection: 'row' }}>
                <MaterialIcons name="public" size={18} color={colors.primary} />
                <CustomText
                  fontType="PoppinsMedium"
                  style={{ fontSize: fontSizes.large, color: colors.primary }}
                >
                  {`${day.city} - ${day.country}`}
                </CustomText>
              </View>
              <CustomText fontType="PoppinsMedium">Restaurantes:</CustomText>
              {day.restaurants.map((restaurant, index) => (
                <CustomText
                  style={{ marginLeft: 4 }}
                  key={`${restaurant.name}-${index}`}
                >
                  - {restaurant.name}
                </CustomText>
              ))}

              <CustomText fontType="PoppinsMedium">
                Pontos Turísticos:
              </CustomText>
              {day.touristicPoints.map((touristicPoint, index) => (
                <CustomText
                  style={{ marginLeft: 4 }}
                  key={`${touristicPoint.name}-${index}`}
                >
                  - {touristicPoint.name}
                </CustomText>
              ))}
            </View>
          </Accordion>
        ))}
      </ScrollView>
    </PrivateScreenTemplate>
  );
}
