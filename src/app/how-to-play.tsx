import { router } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import React from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme/theme';

export default function HowToPlay() {
  const roles = [
    ['King', 'രാജാവ്', 'Ends the round and reveals the result.', theme.colors.gold],
    ['Minister', 'മന്ത്രി', 'Identifies who should be suspected.', theme.colors.emerald],
    ['Police', 'പോലീസ്', 'Chooses the player who is the thief.', theme.colors.blue],
    ['Thief', 'കള്ളൻ', 'Avoids detection and escapes successfully.', theme.colors.coral],
  ] as const;
  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.header}><Pressable onPress={() => router.back()}><ArrowLeft color={theme.colors.cream} size={26}/></Pressable><Text style={styles.title}>How to Play</Text><View style={{width:26}}/></View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Secret roles. Bold guesses.</Text>
        <Text style={styles.intro}>Gather 4 or more friends, pass one phone around, and uncover the Thief.</Text>
        <Text style={styles.section}>THE FOUR ROLES</Text>
        {roles.map(([name, ml, desc, color]) => <View key={name} style={[styles.roleCard, { borderLeftColor: color }]}><Text style={[styles.roleName, { color }]}>{name}</Text><Text style={styles.ml}>{ml}</Text><Text style={styles.roleDesc}>{desc}</Text></View>)}
        <Text style={styles.section}>HOW A ROUND WORKS</Text>
        {['Every player privately reveals a role.', 'The Minister chooses the suspected Thief.', 'The Police chooses a player to investigate.', 'The King reveal shows every role and the score.', 'Start another round and keep the same totals.'].map((step, i) => <View key={step} style={styles.step}><View style={styles.stepNumber}><Text style={styles.stepNumberText}>{i + 1}</Text></View><Text style={styles.stepText}>{step}</Text></View>)}
        <Text style={styles.section}>SCORING</Text>
        <View style={styles.scoring}><Text style={styles.scoreLine}>King <Text style={styles.scorePoints}>+100</Text></Text><Text style={styles.scoreLine}>Minister <Text style={styles.scorePoints}>+80</Text></Text><Text style={styles.scoreLine}>Police correct <Text style={styles.scorePoints}>+50</Text></Text><Text style={styles.scoreLine}>Thief escapes <Text style={styles.scorePoints}>+200</Text></Text></View>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.colors.midnight }, header: { height: 72, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: theme.colors.cream, fontSize: 21, fontWeight: '900' }, content: { padding: 20, paddingBottom: 40 },
  heading: { color: theme.colors.cream, fontSize: 30, fontWeight: '900' }, intro: { color: theme.colors.muted, lineHeight: 22, marginTop: 8, marginBottom: 20 },
  section: { color: theme.colors.gold, fontSize: 12, fontWeight: '900', letterSpacing: 1.5, marginTop: 16, marginBottom: 10 },
  roleCard: { minHeight: 92, backgroundColor: '#24184A', borderRadius: 16, borderLeftWidth: 5, padding: 14, marginBottom: 8 }, roleName: { fontSize: 18, fontWeight: '900' }, ml: { color: theme.colors.cream, position: 'absolute', right: 14, top: 14, fontSize: 16 }, roleDesc: { color: theme.colors.muted, marginTop: 8 },
  step: { minHeight: 58, flexDirection: 'row', alignItems: 'center', gap: 12 }, stepNumber: { width: 38, height: 38, borderRadius: 19, backgroundColor: theme.colors.gold, alignItems: 'center', justifyContent: 'center' }, stepNumberText: { color: theme.colors.ink, fontWeight: '900' }, stepText: { color: theme.colors.cream, flex: 1, lineHeight: 20 },
  scoring: { backgroundColor: '#24184A', borderRadius: 18, padding: 16 }, scoreLine: { color: theme.colors.cream, fontWeight: '800', height: 36 }, scorePoints: { color: theme.colors.gold, fontWeight: '900' },
});
