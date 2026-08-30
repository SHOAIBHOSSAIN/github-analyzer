import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../theme/colors';

export const StatBadge = ({ label, value }: { label: string; value: string | number }) => (
  <View style={styles.container}>
    <Text style={styles.value}>{value}</Text>
    <Text style={styles.label}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    minWidth: 72,
  },
  value: { color: colors.textPrimary, fontSize: 16, fontWeight: '700' },
  label: { color: colors.textSecondary, fontSize: 11, marginTop: 2 },
});
