import { router } from 'expo-router';
import { BarChart3, CircleHelp, Settings, Swords } from 'lucide-react-native';
import React from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CharacterArt } from '../components/CharacterArt';
import { useGame } from '../game/game-store';
import { theme } from '../theme/theme';

export default function Home() {
  const { players, round } = useGame();
  return (
    <SafeAreaView style={styles.page}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}><View><Text style={styles.eyebrow}>KERALA PARTY GAME</Text><Text style={styles.title}>Kallanum Policum</Text></View><Pressable onPress={() => router.push('/settings')}><Settings color={theme.colors.cream} size={26}/></Pressable></View>
        <View style={styles.heroCard}>
          <View style={styles.heroText}><Text style={styles.heroTag}>OFFLINE • PASS & PLAY</Text><Text style={styles.heroTitle}>Outsmart{'\n'}the Police</Text></View>
          <View style={styles.heroArt}><CharacterArt role="police" size={210}/></View>
        </View>
        <Pressable style={styles.primary} onPress={() => router.push('/setup')}><Swords color={theme.colors.ink} size={24}/><Text style={styles.primaryText}>PLAY GAME</Text></Pressable>
        <Pressable style={styles.quick} onPress={() => { router.push('/setup'); }}><Text style={styles.quickText}>QUICK PLAY • 4 PLAYERS</Text></Pressable>
        <View style={styles.statsRow}>
          <View style={styles.stat}><Text style={styles.statValue}>{players.length}</Text><Text style={styles.statLabel}>Players</Text></View>
          <View style={styles.divider}/>
          <View style={styles.stat}><Text style={styles.statValue}>{round}</Text><Text style={styles.statLabel}>Round</Text></View>
          <View style={styles.divider}/>
          <View style={styles.stat}><Text style={styles.statValue}>Offline</Text><Text style={styles.statLabel}>Mode</Text></View>
        </View>
        <View style={styles.menuRow}>
          <Pressable style={styles.menuCard} onPress={() => router.push('/how-to-play')}><CircleHelp color={theme.colors.gold} size={28}/><Text style={styles.menuText}>How to Play</Text></Pressable>
          <Pressable style={styles.menuCard} onPress={() => router.push('/scoreboard')}><BarChart3 color={theme.colors.emerald} size={28}/><Text style={styles.menuText}>Statistics</Text></Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.colors.midnight },
  scroll: { padding: 20, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  eyebrow: { color: theme.colors.gold, fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  title: { color: theme.colors.cream, fontSize: 24, fontWeight: '900', marginTop: 2 },
  heroCard: { height: 250, backgroundColor: '#302056', borderRadius: 28, overflow: 'hidden', marginBottom: 16, borderWidth: 1, borderColor: '#FFFFFF12' },
  heroText: { position: 'absolute', zIndex: 2, left: 20, top: 28 },
  heroTag: { color: theme.colors.emerald, fontSize: 11, fontWeight: '900', letterSpacing: 1 },
  heroTitle: { color: theme.colors.cream, fontSize: 34, fontWeight: '900', lineHeight: 40, marginTop: 12 },
  heroArt: { position: 'absolute', right: -18, bottom: -18 },
  primary: { height: 62, borderRadius: theme.radius.pill, backgroundColor: theme.colors.gold, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 },
  primaryText: { color: theme.colors.ink, fontSize: 17, fontWeight: '900', letterSpacing: 1 },
  quick: { height: 54, borderRadius: theme.radius.pill, borderWidth: 1, borderColor: '#FFFFFF20', alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  quickText: { color: theme.colors.cream, fontWeight: '800' },
  statsRow: { height: 82, marginTop: 16, borderRadius: 20, backgroundColor: '#24184A', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  stat: { alignItems: 'center', flex: 1 }, statValue: { color: theme.colors.cream, fontSize: 18, fontWeight: '900' }, statLabel: { color: theme.colors.muted, fontSize: 12, marginTop: 4 },
  divider: { height: 38, width: 1, backgroundColor: '#FFFFFF12' },
  menuRow: { flexDirection: 'row', gap: 12, marginTop: 12 },
  menuCard: { flex: 1, height: 92, borderRadius: 20, backgroundColor: '#24184A', alignItems: 'center', justifyContent: 'center', gap: 8 },
  menuText: { color: theme.colors.cream, fontWeight: '800' },
});
