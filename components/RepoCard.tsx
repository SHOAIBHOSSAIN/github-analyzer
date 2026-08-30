import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { GitHubRepo } from '../types/github';
import { colors, spacing, radius } from '../theme/colors';

export const RepoCard = ({
  repo,
  onPress,
}: {
  repo: GitHubRepo;
  onPress: () => void;
}) => {
  const dotColor =
    (repo.language &&
      (colors.languageDot as Record<string, string>)[repo.language]) ||
    colors.languageDot.default;

  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressed]} onPress={onPress}>
      <View style={styles.topRow}>
        <Text style={styles.name} numberOfLines={1}>
          {repo.name}
        </Text>
        <View style={styles.starRow}>
          <Text style={styles.starIcon}>★</Text>
          <Text style={styles.starCount}>{repo.stargazers_count}</Text>
        </View>
      </View>

      {repo.description ? (
        <Text style={styles.description} numberOfLines={2}>
          {repo.description}
        </Text>
      ) : (
        <Text style={styles.noDescription}>No description</Text>
      )}

      <View style={styles.bottomRow}>
        {repo.language && (
          <View style={styles.languageRow}>
            <View style={[styles.dot, { backgroundColor: dotColor }]} />
            <Text style={styles.language}>{repo.language}</Text>
          </View>
        )}
        <Text style={styles.updated}>
          Updated {new Date(repo.updated_at).toLocaleDateString()}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
  },
  pressed: { opacity: 0.7 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { color: colors.accent, fontSize: 15, fontWeight: '700', flex: 1, marginRight: spacing.sm },
  starRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  starIcon: { color: colors.warning, fontSize: 13 },
  starCount: { color: colors.textSecondary, fontSize: 13 },
  description: { color: colors.textSecondary, fontSize: 13, marginTop: 6 },
  noDescription: { color: colors.textSecondary, fontSize: 13, marginTop: 6, fontStyle: 'italic' },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  languageRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  language: { color: colors.textSecondary, fontSize: 12 },
  updated: { color: colors.textSecondary, fontSize: 11 },
});
