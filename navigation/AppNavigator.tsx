import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SearchScreen } from '../screens/SearchScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { RepoDetailScreen } from '../screens/RepoDetailScreen';
import { colors } from '../theme/colors';

export type RootStackParamList = {
  Search: undefined;
  Profile: { username: string };
  RepoDetail: { repo: any };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.surface,
    text: colors.textPrimary,
    border: colors.border,
    primary: colors.accent,
  },
};

export const AppNavigator = () => (
  <NavigationContainer theme={navTheme}>
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.textPrimary,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="Search" component={SearchScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={({ route }: any) => ({ title: `@${route.params.username}` })}
      />
      <Stack.Screen
        name="RepoDetail"
        component={RepoDetailScreen}
        options={{ title: 'Repository' }}
      />
    </Stack.Navigator>
  </NavigationContainer>
);
