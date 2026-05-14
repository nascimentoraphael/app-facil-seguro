import { colors } from '@/theme';
import { StyleSheet, View } from 'react-native';

type ProgressBarProps = {
  pct: number;
};

export const ProgressBar = ({ pct }: ProgressBarProps) => {
  return (
    <View style={styles.barBg}>
      <View style={[styles.barFill, { width: `${pct}%` }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  barBg: { height: 8, backgroundColor: '#E5E7EB', borderRadius: 999 },
  barFill: { height: 8, backgroundColor: colors.primary, borderRadius: 999 },
});
