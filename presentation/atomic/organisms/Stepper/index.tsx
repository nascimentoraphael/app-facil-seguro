// components/Stepper.tsx
import { colors } from '@/theme';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ProgressBar } from '../../atoms';

type Props = { step: number; total: number; title: string };

export const Stepper: React.FC<Props> = ({ step, total, title }) => {
  const pct = Math.round(Math.max(0, Math.min(100, (step / total) * 100)));
  return (
    <View
      style={styles.wrapper}
      accessibilityRole="progressbar"
      accessibilityValue={{ now: pct, min: 0, max: 100 }}
    >
      <Text style={styles.title}>{title}</Text>
      <ProgressBar pct={pct} />
      <Text style={styles.caption}>
        {step} / {total}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    padding: 8,
    backgroundColor: colors.gray[100],
    borderRadius: 8,
    marginBottom: 16,
  },
  title: { fontWeight: '600', fontSize: 16, marginBottom: 8 },
  caption: { marginTop: 8, color: '#6B7280' },
});
