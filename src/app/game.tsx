import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Search, ShieldCheck } from 'lucide-react-native';
import React, { useState } from 'react';
import { Modal, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CharacterArt } from '../components/CharacterArt';
import { useGame } from '../game/game-store';
import { theme } from '../theme/theme';

export default function Game() {
  const { players, phase, setPhase, suspectedId, setSuspectedId, policeGuessId, setPoliceGuessId, submitPoliceGuess, round, settings } = useGame();
  const [confirm, setConfirm] = useState(false);
  const minister = players.find(p => p.role === 'minister');
  const police = players.find(p => p.role === 'police');
  const isMinister = phase === 'ministerGuess';
  const selected = players.find(p => p.id === (isMinister ? suspectedId : policeGuessId));

  const submit = () => {
    if (!selected) return;
    if (isMinister) {
      setSuspectedId(selected.id);
      if (settings.haptics) Haptics.selectionAsync().catch(() => {});
      setPhase('policeInvestigation');
    } else {
      setPoliceGuessId(selected.id);
      submitPoliceGuess(selected.id);
      setConfirm(false);
      router.push('/results');
    }
  };

  const canSelect = (player: typeof players[number]) => isMinister || player.role !== 'police';

  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.header}><Text style={styles.round}>ROUND {round}</Text><Text style={styles.phase}>{isMinister ? 'MINISTER IDENTIFICATION' : 'POLICE INVESTIGATION'}</Text></View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}><View><Text style={styles.heroLabel}>{isMinister ? 'Minister' : 'Police'}</Text><Text style={styles.heroName}>{isMinister ? minister?.name : police?.name}</Text><Text style={styles.instruction}>{isMinister ? 'Who do you think is the thief?' : 'Choose the player to investigate.'}</Text></View><CharacterArt role={isMinister ? 'minister' : 'police'} size={150}/></View>
        {isMinister && suspectedId && <View style={styles.suspect}><Search color={theme.colors.gold} size={18}/><Text style={styles.suspectText}>Suspected: {players.find(p => p.id === suspectedId)?.name}</Text></View>}
        <Text style={styles.label}>SELECT A PLAYER</Text>
        <View style={styles.grid}>{players.filter(canSelect).map(player => {
          const chosen = selected?.id === player.id;
          return <Pressable key={player.id} onPress={() => isMinister ? setSuspectedId(player.id) : setPoliceGuessId(player.id)} style={[styles.player, chosen && styles.selected]}><View style={[styles.avatar, { backgroundColor: chosen ? theme.colors.gold : theme.colors.purple }]}><Text style={styles.avatarText}>{player.name.charAt(0)}</Text></View><Text numberOfLines={1} style={styles.name}>{player.name}</Text></Pressable>;
        })}</View>
      </ScrollView>
      <View style={styles.footer}><Pressable disabled={!selected} style={[styles.button, !selected && { opacity: .45 }]} onPress={() => isMinister ? submit() : setConfirm(true)}><ShieldCheck color={theme.colors.ink} size={21}/><Text style={styles.buttonText}>{isMinister ? 'SUBMIT SUSPICION' : 'INVESTIGATE'}</Text></Pressable></View>
      <Modal visible={confirm} transparent animationType="slide" onRequestClose={() => setConfirm(false)}><View style={styles.modalBackdrop}><View style={styles.modal}><Text style={styles.modalTitle}>Confirm investigation?</Text><Text style={styles.modalText}>Investigate {selected?.name}?</Text><Pressable style={styles.modalPrimary} onPress={submit}><Text style={styles.buttonText}>CONFIRM</Text></Pressable><Pressable style={styles.modalCancel} onPress={() => setConfirm(false)}><Text style={styles.modalCancelText}>CANCEL</Text></Pressable></View></View></Modal>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.colors.midnight }, header: { height: 68, alignItems: 'center', justifyContent: 'center' },
  round: { color: theme.colors.gold, fontSize: 11, fontWeight: '900', letterSpacing: 1.5 }, phase: { color: theme.colors.cream, fontSize: 17, fontWeight: '900', marginTop: 3 },
  content: { paddingHorizontal: 20, paddingBottom: 110 }, hero: { height: 170, backgroundColor: '#302056', borderRadius: 24, flexDirection: 'row', alignItems: 'center', paddingLeft: 18, overflow: 'hidden' },
  heroLabel: { color: theme.colors.emerald, fontWeight: '900' }, heroName: { color: theme.colors.cream, fontSize: 28, fontWeight: '900' }, instruction: { color: theme.colors.muted, width: 180, marginTop: 6, lineHeight: 20 },
  suspect: { height: 48, marginTop: 10, borderRadius: 14, backgroundColor: '#F5C45118', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, gap: 8 }, suspectText: { color: theme.colors.gold, fontWeight: '800' },
  label: { color: theme.colors.muted, fontSize: 12, fontWeight: '900', letterSpacing: 1.5, marginVertical: 14 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 }, player: { width: '48%', height: 112, borderRadius: 18, backgroundColor: '#24184A', borderWidth: 2, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center' }, selected: { borderColor: theme.colors.gold },
  avatar: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: theme.colors.cream, fontSize: 18, fontWeight: '900' }, name: { color: theme.colors.cream, fontWeight: '800', marginTop: 8, maxWidth: 130 },
  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, backgroundColor: '#17102BF2' }, button: { height: 58, borderRadius: theme.radius.pill, backgroundColor: theme.colors.gold, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }, buttonText: { color: theme.colors.ink, fontWeight: '900', letterSpacing: 1 },
  modalBackdrop: { flex: 1, backgroundColor: '#0008', justifyContent: 'flex-end' }, modal: { backgroundColor: '#302056', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24 }, modalTitle: { color: theme.colors.cream, fontSize: 22, fontWeight: '900' }, modalText: { color: theme.colors.muted, fontSize: 16, marginVertical: 16 },
  modalPrimary: { height: 54, borderRadius: theme.radius.pill, backgroundColor: theme.colors.gold, alignItems: 'center', justifyContent: 'center' }, modalCancel: { height: 54, alignItems: 'center', justifyContent: 'center' }, modalCancelText: { color: theme.colors.cream, fontWeight: '900' },
});
