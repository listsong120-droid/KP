import { router } from 'expo-router';
import { RotateCcw, Trophy } from 'lucide-react-native';
import React from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CharacterArt } from '../components/CharacterArt';
import { useGame } from '../game/game-store';
import type { Role } from '../game/game-types';
import { theme } from '../theme/theme';

const roleColors: Record<Role, string> = { king: theme.colors.gold, minister: theme.colors.emerald, police: theme.colors.blue, thief: theme.colors.coral };
const roleNames: Record<Role, string> = { king: 'King', minister: 'Minister', police: 'Police', thief: 'Thief' };

export default function Results() {
  const { players, policeGuessId, replayRound, round } = useGame();
  const thief = players.find(p => p.role === 'thief');
  const police = players.find(p => p.role === 'police');
  const success = policeGuessId === thief?.id;

  return (
    <SafeAreaView style={styles.page}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.celebration}><CharacterArt role="king" size={150}/><View style={[styles.badge, { backgroundColor: success ? theme.colors.emerald : theme.colors.coral }]}><Text style={styles.badgeText}>{success ? 'CAUGHT!' : 'ESCAPED!'}</Text></View></View>
        <Text style={styles.title}>{success ? 'Justice Prevails' : 'The Thief Wins'}</Text>
        <Text style={styles.subtitle}>Round {round} • Police: {police?.name}</Text>
        <View style={styles.summary}>
          <View style={styles.summaryItem}><Text style={styles.summaryLabel}>ACTUAL THIEF</Text><Text style={[styles.summaryValue, { color: theme.colors.coral }]}>{thief?.name}</Text></View>
          <View style={styles.summaryItem}><Text style={styles.summaryLabel}>POLICE CHOSE</Text><Text style={[styles.summaryValue, { color: success ? theme.colors.emerald : theme.colors.coral }]}>{players.find(p => p.id === policeGuessId)?.name}</Text></View>
        </View>
        <Text style={styles.rolesTitle}>FINAL REVEAL</Text>
        {players.map(player => (
          <View key={player.id} style={styles.player}>
            <View style={[styles.avatar, { backgroundColor: roleColors[player.role ?? 'king'] }]}><Text style={styles.avatarText}>{player.name.charAt(0)}</Text></View>
            <View style={styles.playerInfo}><Text style={styles.playerName}>{player.name}</Text><Text style={[styles.role, { color: roleColors[player.role ?? 'king'] }]}>{roleNames[player.role ?? 'king']}</Text></View>
            <Text style={styles.points}>+{player.roundScore}</Text>
          </View>
        ))}
      </ScrollView>
      <View style={styles.footer}><Pressable style={styles.primary} onPress={() => { replayRound(); router.replace('/lobby'); }}><RotateCcw color={theme.colors.ink} size={20}/><Text style={styles.primaryText}>NEXT ROUND</Text></Pressable><Pressable style={styles.secondary} onPress={() => router.replace('/scoreboard')}><Trophy color={theme.colors.gold} size={20}/><Text style={styles.secondaryText}>SCOREBOARD</Text></Pressable></View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.colors.midnight }, content: { padding: 20, paddingBottom: 150 }, celebration: { height: 190, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', bottom: 8, borderRadius: theme.radius.pill, paddingHorizontal: 16, height: 38, alignItems: 'center', justifyContent: 'center' }, badgeText: { color: theme.colors.ink, fontWeight: '900', letterSpacing: 1 },
  title: { color: theme.colors.cream, fontSize: 28, fontWeight: '900', textAlign: 'center', marginTop: 10 }, subtitle: { color: theme.colors.muted, textAlign: 'center', marginTop: 4 },
  summary: { height: 86, marginTop: 18, borderRadius: 18, backgroundColor: '#24184A', flexDirection: 'row', alignItems: 'center' }, summaryItem: { flex: 1, alignItems: 'center' }, summaryLabel: { color: theme.colors.muted, fontSize: 10, fontWeight: '900' }, summaryValue: { fontSize: 17, fontWeight: '900', marginTop: 6 },
  rolesTitle: { color: theme.colors.muted, fontSize: 12, fontWeight: '900', letterSpacing: 1.5, marginTop: 18, marginBottom: 8 },
  player: { height: 68, borderRadius: 16, backgroundColor: '#24184A', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, marginBottom: 8 },
  avatar: { width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: theme.colors.ink, fontWeight: '900', fontSize: 18 }, playerInfo: { flex: 1, marginLeft: 10 }, playerName: { color: theme.colors.cream, fontWeight: '800' }, role: { fontSize: 12, marginTop: 3, fontWeight: '800' }, points: { color: theme.colors.gold, fontWeight: '900', fontSize: 16 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, backgroundColor: '#17102BF2', flexDirection: 'row', gap: 10 },
  primary: { flex: 1.2, height: 56, borderRadius: theme.radius.pill, backgroundColor: theme.colors.gold, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }, primaryText: { color: theme.colors.ink, fontWeight: '900' },
  secondary: { flex: 1, height: 56, borderRadius: theme.radius.pill, borderWidth: 1, borderColor: '#F5C45155', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }, secondaryText: { color: theme.colors.gold, fontWeight: '900' },
});
