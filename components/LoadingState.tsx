import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../theme/colors';

export const LoadingState = ({ message = 'Loading…' }: { message?: string }) => (
  <View style={styles.container}>
    <ActivityIndicator size="large" color={colors.accent} />
    <Text style={styles.text}>{message}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
  text: { color: colors.textSecondary, marginTop: spacing.sm },
});
