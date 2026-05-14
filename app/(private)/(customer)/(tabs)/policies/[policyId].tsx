import { useInsurerPolicy } from '@/data/InsurerPolicy';
import { CustomText } from '@/presentation/atomic/atoms';
import { ConfirmModal } from '@/presentation/atomic/organisms';
import { PrivateScreenTemplate } from '@/presentation/atomic/templates';
import { colors, fontFamily, fontSizes, paddings, radius } from '@/theme';
import { maskPhone } from '@/utils';
import { MaterialIcons } from '@expo/vector-icons';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';

const formatDeadline = (deadline?: string | null) => {
  if (!deadline) return '-';
  try {
    const [year, month, day] = deadline.split('T')[0].split('-').map(Number);
    const d = new Date(year, month - 1, day);
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  } catch {
    return deadline;
  }
};

const safePhone = (value?: string | number | null): string => {
  if (value == null) return '-';
  try {
    return maskPhone(String(value));
  } catch {
    return String(value);
  }
};

const resolveImageUri = (relativePath?: string | null): string | undefined => {
  if (!relativePath) return undefined;
  return `${process.env.EXPO_PUBLIC_API_URL}/images/${relativePath}`;
};

function InfoGroup({ label, value }: { label: string; value?: string | null }) {
  return (
    <View style={styles.infoGroup}>
      <CustomText style={styles.infoLabel}>{label}</CustomText>
      <CustomText style={styles.infoValue}>{value ?? '-'}</CustomText>
    </View>
  );
}

function LinkGroup({
  label,
  href,
}: {
  label: string;
  href?: string | null;
}) {
  return (
    <View style={styles.infoGroup}>
      <CustomText style={styles.infoLabel}>{label}</CustomText>
      {href ? (
        <TouchableOpacity onPress={() => Linking.openURL(href)} activeOpacity={0.7}>
          <CustomText style={styles.infoLink}>{href}</CustomText>
        </TouchableOpacity>
      ) : (
        <CustomText style={styles.infoValueMuted}>Não informado</CustomText>
      )}
    </View>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

export default function PolicyDetail() {
  const { policyId } = useLocalSearchParams<{ policyId: string }>();
  const router = useRouter();
  const {
    getInsurerPolicyById,
    insurerPolicyById,
    getInsurerPolicyByIdRequestStatus,
    deleteInsurerPolicy,
  } = useInsurerPolicy();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (policyId) getInsurerPolicyById(policyId);
    }, [policyId]),
  );

  const isLoading =
    getInsurerPolicyByIdRequestStatus.status === 'pending' ||
    getInsurerPolicyByIdRequestStatus.status === 'idle' ||
    !insurerPolicyById;

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (getInsurerPolicyByIdRequestStatus.status === 'failed') {
    return (
      <PrivateScreenTemplate title="Detalhes da Apólice">
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 }}>
          <MaterialIcons name="error-outline" size={48} color={colors.gray[300]} />
          <CustomText style={{ color: colors.gray[500] }}>
            Não foi possível carregar a apólice.
          </CustomText>
        </View>
      </PrivateScreenTemplate>
    );
  }

  const policy = insurerPolicyById;
  const insurer = policy.insurer;
  const imageUri = resolveImageUri(insurer?.image?.relativePath);

  return (
    <PrivateScreenTemplate title="Detalhes da Apólice">
      <ConfirmModal
        confirmText="Excluir"
        deniedText="Cancelar"
        toExclude
        isVisible={showDeleteModal}
        title="Deseja excluir a apólice?"
        description="Ao excluir, os dados da apólice serão removidos do sistema."
        onPressConfirm={() => {
          deleteInsurerPolicy(policyId!);
          setShowDeleteModal(false);
        }}
        onPressDenied={() => setShowDeleteModal(false)}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.cardTop}>
          <CustomText style={styles.cardTitle}>Detalhes da Apólice</CustomText>
          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.actionBtn}
              activeOpacity={0.7}
              onPress={() =>
                router.push(
                  `/(private)/(customer)/(tabs)/policies/edit-policy?policyId=${policyId}`,
                )
              }
            >
              <MaterialIcons name="edit" size={20} color={colors.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionBtn}
              activeOpacity={0.7}
              onPress={() => setShowDeleteModal(true)}
            >
              <MaterialIcons name="delete" size={20} color={colors.red[300]} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Banner da seguradora */}
        <View style={styles.banner}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.bannerImage} resizeMode="cover" />
          ) : (
            <View style={styles.bannerPlaceholder}>
              <MaterialIcons name="shield" size={48} color="rgba(255,255,255,0.4)" />
            </View>
          )}
        </View>

        {/* Seguradora */}
        <InfoGroup label="Seguradora" value={insurer?.name} />
        <LinkGroup label="Link para o site" href={insurer?.siteUri} />
        <LinkGroup label="Condições Gerais" href={insurer?.generalConditionsUri} />

        <Divider />

        {/* Informações Gerais */}
        <CustomText style={styles.sectionTitle}>Informações Gerais</CustomText>
        <InfoGroup label="Nome" value={policy.name} />

        <View style={styles.infoGroup}>
          <CustomText style={styles.infoLabel}>Tipo</CustomText>
          <View style={styles.typeBadge}>
            <CustomText style={styles.typeText}>
              {policy.insuranceType?.name ?? '-'}
            </CustomText>
          </View>
        </View>

        <InfoGroup label="Data de Vencimento" value={formatDeadline(policy.deadline)} />

        <Divider />

        {/* Contatos */}
        <CustomText style={styles.sectionTitle}>Contatos</CustomText>
        <InfoGroup label="Contato de Sinistro"               value={safePhone(policy.claimPhoneNumber)} />
        <InfoGroup label="Contato com Atendente"             value={safePhone(policy.attendantPhoneNumber)} />
        <InfoGroup label="Contato com Atendimento Automático" value={safePhone(policy.botPhoneNumber)} />
        <InfoGroup label="Contato de Dúvidas"                value={safePhone(policy.doubtPhoneNumber)} />

        <Divider />

        {/* Anexos */}
        <CustomText style={styles.sectionTitle}>Anexos</CustomText>
        {policy.files && policy.files.length > 0 ? (
          <View style={{ gap: 10 }}>
            {policy.files.map(file => (
              <TouchableOpacity
                key={file.id}
                style={styles.fileItem}
                activeOpacity={0.7}
                onPress={() =>
                  Linking.openURL(
                    `${process.env.EXPO_PUBLIC_API_URL}/images/${file.relativePath}`,
                  )
                }
              >
                <MaterialIcons name="insert-drive-file" size={22} color={colors.primary} />
                <CustomText style={styles.fileName} numberOfLines={1}>
                  {file.originalFilename}
                </CustomText>
                <MaterialIcons name="open-in-new" size={18} color={colors.gray[300]} />
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View style={styles.emptyFiles}>
            <MaterialIcons name="folder-open" size={36} color={colors.gray[300]} />
            <CustomText style={styles.emptyFilesText}>Nenhum anexo disponível</CustomText>
          </View>
        )}
      </ScrollView>
    </PrivateScreenTemplate>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: paddings.xxl,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.gray[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: fontSizes.xxxlarge,
    fontFamily: fontFamily.poppins.semiBold,
    color: colors.primary,
  },
  banner: {
    width: '100%',
    height: 160,
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: colors.primary,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoGroup: {
    marginBottom: 14,
  },
  infoLabel: {
    fontSize: fontSizes.medium,
    color: '#444444',
    marginBottom: 2,
    fontFamily: fontFamily.poppins.regular,
  },
  infoValue: {
    fontSize: fontSizes.xlarge,
    color: '#222222',
    fontFamily: fontFamily.poppins.regular,
  },
  infoValueMuted: {
    fontSize: fontSizes.xlarge,
    color: colors.gray[300],
    fontFamily: fontFamily.poppins.regular,
  },
  infoLink: {
    fontSize: fontSizes.large,
    color: colors.primary,
    textDecorationLine: 'underline',
    fontFamily: fontFamily.poppins.regular,
  },
  divider: {
    height: 1,
    backgroundColor: colors.gray[200],
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: fontSizes.xlarge,
    fontFamily: fontFamily.poppins.semiBold,
    color: colors.primary,
    marginBottom: 12,
  },
  typeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  typeText: {
    color: colors.white,
    fontSize: fontSizes.small,
    fontFamily: fontFamily.poppins.medium,
  },
  fileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: radius.sm,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.white,
    marginBottom: 8,
  },
  fileName: {
    flex: 1,
    fontSize: fontSizes.large,
    color: colors.gray[700],
    fontFamily: fontFamily.poppins.regular,
  },
  emptyFiles: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 16,
  },
  emptyFilesText: {
    color: colors.gray[300],
    fontSize: fontSizes.large,
    fontFamily: fontFamily.poppins.regular,
  },
});
