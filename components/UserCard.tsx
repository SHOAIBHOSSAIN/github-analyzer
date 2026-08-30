import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { GitHubUser, ProfileScore } from '../types/github';
import { colors, spacing, radius } from '../theme/colors';
import { StatBadge } from './StatBadge';

const scoreColor = (label: ProfileScore['label']) => {
  switch (label) {
    case 'Strong':
      return colors.success;
    case 'Solid':
      return colors.accent;
    case 'Getting there':
      return colors.warning;
    default:
      return colors.danger;
  }
};

export const UserCard = ({ user, score }: { user: GitHubUser; score: ProfileScore }) => (
  <View style={styles.card}>
    <View style={styles.headerRow}>
      <Image source={{ uri: user.avatar_url }} style={styles.avatar} />
      <View style={styles.headerText}>
        <Text style={styles.name}>{user.name ?? user.login}</Text>
        <Text style={styles.login}>@{user.login}</Text>
        {user.bio && <Text style={styles.bio}>{user.bio}</Text>}
      </View>
    </View>

    <View style={styles.scoreRow}>
      <View style={[styles.scoreCircle, { borderColor: scoreColor(score.label) }]}>
        <Text style={[styles.scoreNumber, { color: scoreColor(score.label) }]}>
          {score.total}
        </Text>
      </View>
      <View>
        <Text style={styles.scoreLabel}>{score.label}</Text>
        <Text style={styles.scoreSub}>Profile readiness score</Text>
      </View>
    </View>

    <View style={styles.statsRow}>
      <StatBadge label="Repos" value={user.public_repos} />
      <StatBadge label="Followers" value={user.followers} />
      <StatBadge label="Following" value={user.following} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  headerRow: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  avatar: { width: 64, height: 64, borderRadius: 32 },
  headerText: { flex: 1 },
  name: { color: colors.textPrimary, fontSize: 18, fontWeight: '700' },
  login: { color: colors.accent, fontSize: 13, marginTop: 2 },
  bio: { color: colors.textSecondary, fontSize: 13, marginTop: 4 },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  scoreCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreNumber: { fontSize: 18, fontWeight: '800' },
  scoreLabel: { color: colors.textPrimary, fontSize: 15, fontWeight: '600' },
  scoreSub: { color: colors.textSecondary, fontSize: 12 },
  statsRow: { flexDirection: 'row', gap: spacing.sm, justifyContent: 'space-between' },
});
