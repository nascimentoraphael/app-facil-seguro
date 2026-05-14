import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { useState } from 'react';

export function useOpenRoadmapExcel() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function openExcel(roadmapId: string, token: string) {
    try {
      setLoading(true);
      setError(null);

      const url = `${process.env.EXPO_PUBLIC_API_URL}road-maps/${roadmapId}/xlsx`;

      // Caminho temporário para o arquivo
      const tempUri = FileSystem.cacheDirectory + `roadmap-${roadmapId}.xlsx`;

      // Faz o download direto para o cache do app
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: '*/*', // Aceita qualquer tipo de arquivo
        },
      });

      if (!response.ok) {
        throw new Error(
          `Erro ao gerar o Excel: ${response.status} - ${response.statusText}`,
        );
      }

      // Salva o arquivo no cache
      const fileUri = await FileSystem.writeAsStringAsync(
        tempUri,
        await response.text(),
        {
          encoding: FileSystem.EncodingType.UTF8,
        },
      );

      // Checa se o "sharing" está disponível
      const canShare = await Sharing.isAvailableAsync();
      if (!canShare) {
        throw new Error('Compartilhamento não disponível neste dispositivo.');
      }

      // Abre o arquivo diretamente
      await Sharing.shareAsync(fileUri, {
        mimeType:
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // Mime type correto para Excel
        dialogTitle: 'Abrir Roadmap Excel',
      });

      return fileUri;
    } catch (err: any) {
      console.error(err);
      setError(err?.message ?? 'Erro ao abrir o Excel.');
      return null;
    } finally {
      setLoading(false);
    }
  }

  return {
    openExcel,
    loading,
    error,
  };
}
