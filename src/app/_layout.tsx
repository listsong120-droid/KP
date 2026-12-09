import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { GameProvider } from '../game/game-store';
import { theme } from '../theme/theme';

export default function Layout() {
  return (
    <GameProvider>
      <StatusBar style="light" />
      <Stack screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.midnight },
        animation: 'fade',
      }} />
    </GameProvider>
  );
}
