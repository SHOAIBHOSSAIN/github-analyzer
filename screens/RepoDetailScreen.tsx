import React from 'react';
import { View, Text, ScrollView, Pressable, Linking, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../theme/colors';
import { StatBadge } from '../components/StatBadge';

export const RepoDetailScreen = ({ route }: any) => {
  const { repo } = route.params;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.name}>{repo.name}</Text>
      <Text style={styles.fullName}>{repo.full_name}</Text>

      {repo.description && <Text style={styles.description}>{repo.description}</Text>}

      <View style={styles.statsRow}>
        <StatBadge label="Stars" value={repo.stargazers_count} />
        <StatBadge label="Forks" value={repo.forks_count} />
        <StatBadge label="Language" value={repo.language ?? '—'} />
      </View>

      {repo.topics && repo.topics.length > 0 && (
        <View style={styles.topicsRow}>
          {repo.topics.map((topic: string) => (
            <View key={topic} style={styles.topicChip}>
              <Text style={styles.topicText}>{topic}</Text>
            </View>
          ))}
        </View>
      )}

      <Text style={styles.updated}>
        Last updated {new Date(repo.updated_at).toLocaleDateString()}
      </Text>

      <Pressable style={styles.linkButton} onPress={() => Linking.openURL(repo.html_url)}>
        <Text style={styles.linkButtonText}>View on GitHub</Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg },
  name: { color: colors.textPrimary, fontSize: 24, fontWeight: '800' },
  fullName: { color: colors.textSecondary, fontSize: 13, marginTop: 2 },
  description: { color: colors.textPrimary, fontSize: 15, marginTop: spacing.md, lineHeight: 21 },
  statsRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.lg },
  topicsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginTop: spacing.md },
  topicChip: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  topicText: { color: colors.accent, fontSize: 12 },
  updated: { color: colors.textSecondary, fontSize: 12, marginTop: spacing.lg },
  linkButton: {
    backgroundColor: colors.accent,
    borderRadius: radius.sm,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  linkButtonText: { color: colors.background, fontWeight: '700', fontSize: 15 },
});
