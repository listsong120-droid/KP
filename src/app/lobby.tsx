import { router } from 'expo-router';
import { ArrowLeft, Play } from 'lucide-react-native';
import React from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useGame } from '../game/game-store';
import { theme } from '../theme/theme';

export default function Lobby() {
  const { players, round, startRound } = useGame();
  const begin = () => { startRound(); router.replace('/role-reveal'); };
  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.header}><Pressable onPress={() => router.back()}><ArrowLeft color={theme.colors.cream} size={26}/></Pressable><Text style={styles.title}>Game Lobby</Text><Text style={styles.round}>ROUND {round}</Text></View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Ready to play</Text>
        <View style={styles.grid}>{players.map((player, index) => <View key={player.id} style={styles.card}><View style={[styles.avatar, { backgroundColor: [theme.colors.gold, theme.colors.coral, theme.colors.blue, theme.colors.emerald][index % 4] }]}><Text style={styles.avatarText}>{player.name.charAt(0)}</Text></View><Text numberOfLines={1} style={styles.name}>{player.name}</Text></View>)}</View>
        <View style={styles.summary}><Text style={styles.summaryTitle}>Classic rules</Text><Text style={styles.summaryText}>All roles are hidden. The Minister suspects, the Police investigates, and the King reveals.</Text></View>
      </ScrollView>
      <View style={styles.footer}><Pressable style={styles.start} onPress={begin}><Play color={theme.colors.ink} size={22} fill={theme.colors.ink}/><Text style={styles.startText}>START ROUND</Text></Pressable></View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.colors.midnight }, header: { height: 72, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: theme.colors.cream, fontSize: 21, fontWeight: '900' }, round: { color: theme.colors.gold, fontSize: 12, fontWeight: '900' },
  content: { padding: 20, paddingBottom: 120 }, heading: { color: theme.colors.cream, fontSize: 28, fontWeight: '900', marginBottom: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 }, card: { width: '48%', height: 112, backgroundColor: '#24184A', borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: theme.colors.ink, fontWeight: '900', fontSize: 20 }, name: { color: theme.colors.cream, fontWeight: '800', marginTop: 8 },
  summary: { backgroundColor: '#302056', borderRadius: 18, padding: 16, marginTop: 16 }, summaryTitle: { color: theme.colors.gold, fontWeight: '900', fontSize: 16 }, summaryText: { color: theme.colors.muted, lineHeight: 21, marginTop: 6 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: '#17102BEF' }, start: { height: 58, borderRadius: theme.radius.pill, backgroundColor: theme.colors.gold, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 }, startText: { color: theme.colors.ink, fontWeight: '900', letterSpacing: 1 },
});
