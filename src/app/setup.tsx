import { router } from 'expo-router';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react-native';
import React from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useGame } from '../game/game-store';
import { theme } from '../theme/theme';

export default function Setup() {
  const { players, setPlayers } = useGame();
  const updateName = (id: string, name: string) => setPlayers(current => current.map(p => p.id === id ? { ...p, name } : p));
  const remove = (id: string) => setPlayers(current => current.length > 4 ? current.filter(p => p.id !== id) : current);
  const add = () => setPlayers(current => current.length >= 8 ? current : [...current, {
    id: String(Date.now()), name: `Player ${current.length + 1}`, avatar: current.length % 4,
    role: null, roundScore: 0, totalScore: 0, wins: 0, investigations: 0,
  }]);
  const valid = players.length >= 4 && players.every(p => p.name.trim().length > 0);

  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.header}><Pressable onPress={() => router.back()}><ArrowLeft color={theme.colors.cream} size={26}/></Pressable><Text style={styles.title}>New Game</Text><Text style={styles.count}>{players.length}/8</Text></View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.label}>PLAYERS</Text>
        {players.map((player, index) => (
          <View key={player.id} style={styles.playerCard}>
            <View style={[styles.avatar, { backgroundColor: [theme.colors.gold, theme.colors.coral, theme.colors.blue, theme.colors.emerald][index % 4] }]}><Text style={styles.avatarText}>{player.name.trim().charAt(0).toUpperCase() || '?'}</Text></View>
            <TextInput value={player.name} onChangeText={text => updateName(player.id, text)} style={styles.input} placeholder="Player name" placeholderTextColor={theme.colors.muted}/>
            <Pressable onPress={() => remove(player.id)} style={styles.remove}><Trash2 color={players.length > 4 ? theme.colors.coral : '#777'} size={20}/></Pressable>
          </View>
        ))}
        {players.length < 8 && <Pressable style={styles.add} onPress={add}><Plus color={theme.colors.emerald} size={22}/><Text style={styles.addText}>ADD PLAYER</Text></Pressable>}
        <View style={styles.ruleCard}><Text style={styles.ruleTitle}>Selected mode</Text><Text style={styles.ruleValue}>Classic • Pass & Play</Text><Text style={styles.ruleTitle}>Scoring</Text><Text style={styles.ruleValue}>King 100 • Police 50 • Thief 200 escape</Text></View>
      </ScrollView>
      <View style={styles.footer}><Pressable disabled={!valid} style={[styles.start, !valid && { opacity: .45 }]} onPress={() => router.push('/lobby')}><Text style={styles.startText}>CREATE LOBBY</Text></Pressable></View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.colors.midnight },
  header: { height: 72, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: theme.colors.cream, fontSize: 22, fontWeight: '900' }, count: { color: theme.colors.gold, fontWeight: '900' },
  content: { paddingHorizontal: 20, paddingBottom: 120 }, label: { color: theme.colors.muted, fontSize: 12, fontWeight: '900', letterSpacing: 1.5, marginBottom: 10 },
  playerCard: { height: 72, borderRadius: 18, backgroundColor: '#24184A', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, marginBottom: 10 },
  avatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: theme.colors.ink, fontSize: 20, fontWeight: '900' },
  input: { flex: 1, color: theme.colors.cream, fontSize: 17, fontWeight: '800', marginHorizontal: 12 },
  remove: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  add: { height: 54, borderRadius: 16, borderWidth: 1, borderColor: '#35C78A55', borderStyle: 'dashed', alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 },
  addText: { color: theme.colors.emerald, fontWeight: '900' },
  ruleCard: { marginTop: 16, backgroundColor: '#302056', borderRadius: 18, padding: 16 }, ruleTitle: { color: theme.colors.muted, fontSize: 12, marginTop: 6 }, ruleValue: { color: theme.colors.cream, fontSize: 15, fontWeight: '800', marginTop: 4 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: '#17102BEE' },
  start: { height: 58, borderRadius: theme.radius.pill, backgroundColor: theme.colors.gold, alignItems: 'center', justifyContent: 'center' }, startText: { color: theme.colors.ink, fontSize: 16, fontWeight: '900', letterSpacing: 1 },
});
