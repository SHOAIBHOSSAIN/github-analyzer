import React, { useCallback, useEffect, useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { fetchUser, fetchUserRepos, GitHubApiError } from '../services/githubApi';
import { GitHubUser, GitHubRepo, ProfileScore } from '../types/github';
import { calculateProfileScore } from '../utils/scoreCalculator';
import { UserCard } from '../components/UserCard';
import { RepoCard } from '../components/RepoCard';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';
import { colors, spacing } from '../theme/colors';

type Status = 'loading' | 'error' | 'success';

export const ProfileScreen = ({ route, navigation }: any) => {
  const { username } = route.params;
  const [status, setStatus] = useState<Status>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [score, setScore] = useState<ProfileScore | null>(null);

  const load = useCallback(async () => {
    setStatus('loading');
    try {
      const [userData, repoData] = await Promise.all([
        fetchUser(username),
        fetchUserRepos(username),
      ]);
      setUser(userData);
      setRepos(repoData);
      setScore(calculateProfileScore(userData, repoData));
      setStatus('success');
    } catch (err) {
      const message =
        err instanceof GitHubApiError ? err.message : 'Something went wrong.';
      setErrorMessage(message);
      setStatus('error');
    }
  }, [username]);

  useEffect(() => {
    load();
  }, [load]);

  if (status === 'loading') {
    return <LoadingState message={`Analyzing @${username}…`} />;
  }

  if (status === 'error') {
    return <ErrorState message={errorMessage} onRetry={load} />;
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={repos}
        keyExtractor={item => String(item.id)}
        ListHeaderComponent={
          user && score ? (
            <View style={styles.headerWrap}>
              <UserCard user={user} score={score} />
            </View>
          ) : null
        }
        renderItem={({ item }) => (
          <RepoCard
            repo={item}
            onPress={() => navigation.navigate('RepoDetail', { repo: item })}
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState message="No public repositories found." />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  headerWrap: { padding: spacing.lg, paddingBottom: spacing.md },
  list: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
});
