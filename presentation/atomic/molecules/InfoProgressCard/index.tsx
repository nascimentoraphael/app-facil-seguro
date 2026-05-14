// components/molecules/InfoProgressCard.tsx
import { colors, fontSizes, paddings } from '@/theme';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { CustomText } from '../../atoms';

type InfoProgressCardProps = {
  /** Título à esquerda (ex: "Mundo Afora") */
  title: string;
  /** Texto à direita (ex: "5/10") */
  rightText?: string;
  /** Subtítulo abaixo da barra (ex: "Roteiros") */
  subtitle?: string;

  /** Progresso em 0..100 */
  progressPct: number;

  /** Cores / tema */
  accentColor?: string; // borda esquerda e cor de destaque
  borderColor?: string; // bordas finas
  trackColor?: string; // trilho da barra
  fillColor?: string; // preenchimento da barra
  subtitleColor?: string; // cor do subtítulo
  textColor?: string; // cor padrão do texto

  /** Dimensões */
  padding?: number;
  radius?: number;
  progressHeight?: number;

  /** Ações */
  onPress?: () => void;
  disabled?: boolean;

  /** Overrides de estilo */
  style?: ViewStyle;
  titleStyle?: TextStyle;
  rightTextStyle?: TextStyle;
  subtitleStyle?: TextStyle;

  /** Acessibilidade */
  accessibilityLabel?: string;
};

export const InfoProgressCard: React.FC<InfoProgressCardProps> = ({
  title,
  rightText,
  subtitle,
  progressPct,
  accentColor = colors.primary, // azul
  borderColor = colors.gray[200], // gray-200
  trackColor = colors.gray[100], // gray-100
  fillColor, // se não vier, usa accentColor
  subtitleColor,
  textColor = colors.gray[900], // gray-900
  padding = paddings.lg,
  radius = 8,
  progressHeight = 8,
  onPress,
  disabled = false,
  style,
  titleStyle,
  rightTextStyle,
  subtitleStyle,
  accessibilityLabel,
}) => {
  const pct = clamp(progressPct, 0, 100);
  const fill = fillColor ?? accentColor;
  const subColor = subtitleColor ?? accentColor;

  // animação suave do progresso
  const animated = useRef(new Animated.Value(pct)).current;
  useEffect(() => {
    Animated.timing(animated, {
      toValue: pct,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [pct, animated]);

  const widthInterpolate = animated.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  const Container = onPress ? Pressable : View;

  return (
    <Container
      onPress={onPress}
      disabled={disabled}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={
        accessibilityLabel ??
        `${title}. Progresso ${pct}%. ${subtitle ?? ''}`.trim()
      }
      style={[
        styles.base,
        {
          borderLeftColor: accentColor,
          borderLeftWidth: 5,
          borderTopColor: borderColor,
          borderBottomColor: borderColor,
          borderRightColor: borderColor,
          padding,
          borderRadius: radius,
        },
        style,
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <CustomText
          fontType="PoppinsMedium"
          style={[styles.title, { color: textColor }, titleStyle]}
          numberOfLines={1}
        >
          {title}
        </CustomText>

        {!!rightText && (
          <CustomText
            fontType="PoppinsMedium"
            style={[styles.rightText, { color: textColor }, rightTextStyle]}
            numberOfLines={1}
          >
            {rightText}
          </CustomText>
        )}
      </View>

      {/* Progress + subtitle */}
      <View style={styles.section}>
        <View
          style={[
            styles.track,
            {
              backgroundColor: trackColor,
              height: progressHeight,
              borderRadius: progressHeight / 2,
            },
          ]}
        >
          <Animated.View
            style={[
              styles.fill,
              {
                width: widthInterpolate,
                backgroundColor: fill,
                borderRadius: progressHeight / 2,
              },
            ]}
          />
        </View>

        {!!subtitle && (
          <CustomText
            style={[styles.subtitle, { color: subColor }, subtitleStyle]}
            numberOfLines={1}
          >
            {subtitle}
          </CustomText>
        )}
      </View>
    </Container>
  );
};

function clamp(n: number, min: number, max: number) {
  'worklet';
  return Math.max(min, Math.min(max, n));
}

const styles = StyleSheet.create({
  base: {
    width: '100%',
    gap: 8,
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  section: {
    gap: 4,
  },
  title: {
    fontSize: fontSizes.large,
    fontWeight: '600', // equivalente ao PoppinsSemiBold
  },
  rightText: {
    fontSize: 14,
    opacity: 0.9,
  },
  track: {
    width: '100%',
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
  },
  subtitle: {
    fontSize: fontSizes.medium,
  },
});

export default InfoProgressCard;
