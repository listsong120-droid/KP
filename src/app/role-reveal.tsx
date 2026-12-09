import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import React, { useState } from 'react';
import { Animated, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { CharacterArt } from '../components/CharacterArt';
import { useGame } from '../game/game-store';
import type { Role } from '../game/game-types';
import { theme } from '../theme/theme';

const roleInfo: Record<Role, { name: string; ml: string; desc: string; color: string }> = {
  king: { name: 'King', ml: 'രാജാവ്', desc: 'Reveal the final truth and end the round.', color: theme.colors.gold },
  minister: { name: 'Minister', ml: 'মন্ত্রী', desc: 'Suspect the thief and guide the investigation.', color: theme.colors.emerald },
  police: { name: 'Police', ml: 'പോലീസ്', desc: 'Identify the thief before the round ends.', color: theme.colors.blue },
  thief: { name: 'Thief', ml: 'കള്ളൻ', desc: 'Avoid suspicion and escape the Police.', color: theme.colors.coral },
};

export default function RoleReveal() {
  const { players, revealIndex, setRevealIndex, setPhase, settings } = useGame();
  const [revealed, setRevealed] = useState(false);
  const [flip] = useState(new Animated.Value(0));
  const player = players[revealIndex];
  const role = player?.role ?? 'king';
  const info = roleInfo[role];

  const reveal = () => {
    setRevealed(true);
    if (settings.haptics) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    Animated.timing(flip, { toValue: 1, duration: settings.reducedMotion ? 1 : 420, useNativeDriver: true }).start();
  };
  const next = () => {
    if (revealIndex >= players.length - 1) {
      setPhase('ministerGuess');
      router.replace('/game');
    } else {
      setRevealIndex(revealIndex + 1);
      setRevealed(false);
      flip.setValue(0);
    }
  };
  const front = flip.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const back = flip.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });

  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.progress}><View style={[styles.progressFill, { width: `${((revealIndex + 1) / players.length) * 100}%` }]} /></View>
      <Text style={styles.step}>PLAYER {revealIndex + 1} OF {players.length}</Text>
      <Text style={styles.prompt}>{revealed ? 'Remember your role' : `Pass the phone to ${player?.name}`}</Text>
      <View style={styles.cardArea}>
        <Animated.View style={[styles.card, { transform: [{ rotateY: front }], opacity: revealed ? 0 : 1 }]}>
          <View style={styles.mystery}><Text style={styles.question}>?</Text><Text style={styles.secret}>SECRET ROLE</Text></View>
        </Animated.View>
        <Animated.View style={[styles.card, styles.roleCard, { borderColor: info.color, transform: [{ rotateY: back }], opacity: revealed ? 1 : 0 }]}>
          <CharacterArt role={role} size={180}/>
          <Text style={[styles.role, { color: info.color }]}>{info.name}</Text>
          <Text style={styles.malayalam}>{info.ml}</Text>
          <Text style={styles.description}>{info.desc}</Text>
        </Animated.View>
      </View>
      {!revealed ? (
        <Pressable style={styles.button} onPress={reveal}><Text style={styles.buttonText}>TAP TO REVEAL</Text></Pressable>
      ) : (
        <Pressable style={[styles.button, { backgroundColor: info.color }]} onPress={next}><Text style={styles.buttonText}>HIDE & CONTINUE</Text></Pressable>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.colors.midnight, alignItems: 'center', padding: 20 },
  progress: { width: '100%', height: 6, borderRadius: 3, backgroundColor: '#FFFFFF14', marginTop: 12 },
  progressFill: { height: 6, borderRadius: 3, backgroundColor: theme.colors.gold },
  step: { color: theme.colors.gold, fontWeight: '900', letterSpacing: 1.5, marginTop: 20 }, prompt: { color: theme.colors.cream, fontSize: 21, fontWeight: '900', marginTop: 10, textAlign: 'center' },
  cardArea: { flex: 1, width: '100%', maxHeight: 470, justifyContent: 'center', alignItems: 'center' },
  card: { position: 'absolute', width: 280, height: 390, borderRadius: 28, backgroundColor: '#302056', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#FFFFFF18', backfaceVisibility: 'hidden' },
  mystery: { alignItems: 'center' }, question: { color: theme.colors.gold, fontSize: 120, fontWeight: '900' }, secret: { color: theme.colors.cream, letterSpacing: 3, fontWeight: '900' },
  roleCard: { padding: 10 }, role: { fontSize: 30, fontWeight: '900', marginTop: -12 }, malayalam: { color: theme.colors.cream, fontSize: 20, marginTop: 2 }, description: { color: theme.colors.muted, textAlign: 'center', paddingHorizontal: 18, marginTop: 8, lineHeight: 19 },
  button: { width: '100%', height: 58, borderRadius: theme.radius.pill, backgroundColor: theme.colors.gold, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  buttonText: { color: theme.colors.ink, fontWeight: '900', letterSpacing: 1 },
});
