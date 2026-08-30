import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { colors, spacing, radius } from '../theme/colors';

const RECENT_SEARCHES = ['torvalds', 'gaearon', 'sindresorhus'];

export const SearchScreen = ({ navigation }: any) => {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  const handleSearch = (username: string) => {
    if (!username.trim()) return;
    navigation.navigate('Profile', { username: username.trim() });
  };

  const canSearch = query.trim().length > 0;

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <View style={styles.logoBadge}>
            <Text style={styles.logoIcon}>{'</>'}</Text>
          </View>
          <Text style={styles.title}>GitHub Analyzer</Text>
          <Text style={styles.subtitle}>
            Look up any GitHub profile and get an instant readiness breakdown
          </Text>
        </View>

        <View style={[styles.searchBar, focused && styles.searchBarFocused]}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter GitHub username"
            placeholderTextColor={colors.textSecondary}
            value={query}
            onChangeText={setQuery}
            autoCapitalize="none"
            autoCorrect={false}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onSubmitEditing={() => handleSearch(query)}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <Pressable
              style={styles.clearButton}
              onPress={() => setQuery('')}
              hitSlop={8}
            >
              <Text style={styles.clearIcon}>✕</Text>
            </Pressable>
          )}
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            !canSearch && styles.buttonDisabled,
            pressed && canSearch && styles.buttonPressed,
          ]}
          onPress={() => handleSearch(query)}
          disabled={!canSearch}
        >
          <Text style={[styles.buttonText, !canSearch && styles.buttonTextDisabled]}>
            Analyze profile
          </Text>
        </Pressable>

        <Text style={styles.sectionLabel}>RECENT SEARCHES</Text>
        <FlatList
          data={RECENT_SEARCHES}
          keyExtractor={item => item}
          style={{ flexGrow: 0 }}
          renderItem={({ item }) => (
            <Pressable
              style={({ pressed }) => [styles.chip, pressed && styles.chipPressed]}
              onPress={() => handleSearch(item)}
            >
              <View style={styles.chipAvatar}>
                <Text style={styles.chipAvatarText}>{item[0].toUpperCase()}</Text>
              </View>
              <Text style={styles.chipText}>@{item}</Text>
            </Pressable>
          )}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: spacing.sm }}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1, padding: spacing.lg },
  header: { marginTop: spacing.lg, marginBottom: spacing.xl, alignItems: 'flex-start' },
  logoBadge: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  logoIcon: { color: colors.accent, fontSize: 18, fontWeight: '700' },
  title: { color: colors.textPrimary, fontSize: 28, fontWeight: '800' },
  subtitle: { color: colors.textSecondary, fontSize: 14, marginTop: spacing.xs, lineHeight: 20 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
  },
  searchBarFocused: {
    borderColor: colors.accent,
  },
  searchIcon: { color: colors.textSecondary, fontSize: 18, marginRight: spacing.sm },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 15,
    paddingVertical: spacing.md,
  },
  clearButton: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearIcon: { color: colors.textSecondary, fontSize: 12 },
  button: {
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  buttonPressed: { opacity: 0.85 },
  buttonDisabled: { backgroundColor: colors.surfaceAlt },
  buttonText: { color: colors.background, fontWeight: '700', fontSize: 15 },
  buttonTextDisabled: { color: colors.textSecondary },
  sectionLabel: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    gap: spacing.xs,
  },
  chipPressed: { backgroundColor: colors.surfaceAlt },
  chipAvatar: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipAvatarText: { color: colors.background, fontSize: 10, fontWeight: '700' },
  chipText: { color: colors.textPrimary, fontSize: 13 },
});