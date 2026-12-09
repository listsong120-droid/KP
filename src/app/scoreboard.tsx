import { router } from 'expo-router';
import { ArrowLeft, Crown, RotateCcw, Trash2 } from 'lucide-react-native';
import React from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useGame } from '../game/game-store';
import { theme } from '../theme/theme';

export default function Scoreboard() {
  const { players, resetScores, round, resetGame } = useGame();
  const leader = [...players].sort((a, b) => b.totalScore - a.totalScore)[0];
  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.header}><Pressable onPress={() => router.back()}><ArrowLeft color={theme.colors.cream} size={26}/></Pressable><Text style={styles.title}>Scoreboard</Text><Text style={styles.round}>R{round}</Text></View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}><Crown color={theme.colors.gold} size={34} fill={theme.colors.gold}/><Text style={styles.heroLabel}>LEADING PLAYER</Text><Text style={styles.heroName}>{leader?.name}</Text><Text style={styles.heroScore}>{leader?.totalScore ?? 0} pts</Text></View>
        <Text style={styles.listTitle}>PLAYERS</Text>
        {[...players].sort((a, b) => b.totalScore - a.totalScore).map((player, index) => (
          <View key={player.id} style={[styles.row, index === 0 && styles.leaderRow]}>
            <View style={styles.rank}><Text style={styles.rankText}>{index + 1}</Text></View>
            <View style={[styles.avatar, { backgroundColor: [theme.colors.gold, theme.colors.coral, theme.colors.blue, theme.colors.emerald][index % 4] }]}><Text style={styles.avatarText}>{player.name.charAt(0)}</Text></View>
            <View style={styles.info}><Text style={styles.name}>{player.name}</Text><Text style={styles.detail}>{player.wins} wins • {player.investigations} investigations</Text></View>
            <View style={styles.score}><Text style={styles.scoreValue}>{player.totalScore}</Text><Text style={styles.roundPoints}>+{player.roundScore}</Text></View>
          </View>
        ))}
      </ScrollView>
      <View style={styles.footer}><Pressable style={styles.reset} onPress={resetScores}><RotateCcw color={theme.colors.gold} size={19}/><Text style={styles.resetText}>RESET SCORES</Text></Pressable><Pressable style={styles.home} onPress={() => { resetGame(); router.replace('/home'); }}><Trash2 color={theme.colors.cream} size={19}/><Text style={styles.homeText}>NEW GAME</Text></Pressable></View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.colors.midnight }, header: { height: 72, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: theme.colors.cream, fontSize: 21, fontWeight: '900' }, round: { color: theme.colors.gold, fontWeight: '900' }, content: { padding: 20, paddingBottom: 110 },
  hero: { height: 180, borderRadius: 24, backgroundColor: '#302056', alignItems: 'center', justifyContent: 'center' }, heroLabel: { color: theme.colors.gold, fontSize: 11, fontWeight: '900', letterSpacing: 1.5, marginTop: 6 }, heroName: { color: theme.colors.cream, fontSize: 26, fontWeight: '900', marginTop: 4 }, heroScore: { color: theme.colors.muted, marginTop: 2 },
  listTitle: { color: theme.colors.muted, fontSize: 12, fontWeight: '900', letterSpacing: 1.5, marginVertical: 14 }, row: { height: 76, backgroundColor: '#24184A', borderRadius: 18, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, marginBottom: 8 }, leaderRow: { borderWidth: 1, borderColor: '#F5C45155' },
  rank: { width: 26, alignItems: 'center' }, rankText: { color: theme.colors.muted, fontWeight: '900' }, avatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: theme.colors.ink, fontWeight: '900', fontSize: 18 },
  info: { flex: 1, marginLeft: 10 }, name: { color: theme.colors.cream, fontWeight: '900' }, detail: { color: theme.colors.muted, fontSize: 11, marginTop: 4 }, score: { alignItems: 'flex-end' }, scoreValue: { color: theme.colors.cream, fontSize: 18, fontWeight: '900' }, roundPoints: { color: theme.colors.emerald, fontSize: 12, marginTop: 2 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16, backgroundColor: '#17102BF2', flexDirection: 'row', gap: 10 }, reset: { flex: 1, height: 54, borderRadius: theme.radius.pill, borderWidth: 1, borderColor: '#F5C45155', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }, resetText: { color: theme.colors.gold, fontWeight: '900' },
  home: { flex: 1, height: 54, borderRadius: theme.radius.pill, backgroundColor: '#302056', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }, homeText: { color: theme.colors.cream, fontWeight: '900' },
});
