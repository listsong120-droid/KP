import { router } from 'expo-router';
import { ArrowLeft, RotateCcw, Volume2, Vibrate, Zap } from 'lucide-react-native';
import React from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useGame } from '../game/game-store';
import { theme } from '../theme/theme';

export default function Settings() {
  const { settings, updateSettings, resetGame } = useGame();
  const rows = [
    { icon: Volume2, label: 'Sound effects', value: settings.sound, key: 'sound' as const },
    { icon: Vibrate, label: 'Haptic feedback', value: settings.haptics, key: 'haptics' as const },
    { icon: Zap, label: 'Reduced animation', value: settings.reducedMotion, key: 'reducedMotion' as const },
  ];
  return (
    <SafeAreaView style={styles.page}>
      <View style={styles.header}><Pressable onPress={() => router.back()}><ArrowLeft color={theme.colors.cream} size={26}/></Pressable><Text style={styles.title}>Settings</Text><View style={{width:26}}/></View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.section}>PREFERENCES</Text>
        {rows.map(({ icon: Icon, label, value, key }) => <View key={key} style={styles.row}><View style={styles.icon}><Icon color={theme.colors.gold} size={22}/></View><Text style={styles.label}>{label}</Text><Switch value={value} onValueChange={next => updateSettings({ [key]: next })} trackColor={{ false: '#4A415E', true: theme.colors.emerald }} thumbColor={theme.colors.cream}/></View>)}
        <Text style={styles.section}>LANGUAGE</Text>
        <View style={styles.languageRow}><Pressable style={[styles.language, settings.language === 'en' && styles.languageSelected]} onPress={() => updateSettings({ language: 'en' })}><Text style={[styles.languageText, settings.language === 'en' && styles.languageTextSelected]}>English</Text></Pressable><Pressable style={[styles.language, settings.language === 'ml' && styles.languageSelected]} onPress={() => updateSettings({ language: 'ml' })}><Text style={[styles.languageText, settings.language === 'ml' && styles.languageTextSelected]}>മലയാളം</Text></Pressable></View>
        <Text style={styles.section}>DANGER ZONE</Text>
        <Pressable style={styles.reset} onPress={resetGame}><RotateCcw color={theme.colors.coral} size={21}/><View style={styles.resetTextWrap}><Text style={styles.resetTitle}>Reset game</Text><Text style={styles.resetDesc}>Clear players, scores, and progress</Text></View></Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.colors.midnight }, header: { height: 72, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: theme.colors.cream, fontSize: 21, fontWeight: '900' }, content: { padding: 20 },
  section: { color: theme.colors.gold, fontSize: 12, fontWeight: '900', letterSpacing: 1.5, marginBottom: 10, marginTop: 8 }, row: { height: 68, backgroundColor: '#24184A', borderRadius: 16, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, marginBottom: 8 },
  icon: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#302056', alignItems: 'center', justifyContent: 'center' }, label: { flex: 1, color: theme.colors.cream, fontWeight: '800', marginLeft: 12 },
  languageRow: { flexDirection: 'row', gap: 10 }, language: { flex: 1, height: 56, borderRadius: 16, borderWidth: 1, borderColor: '#FFFFFF18', alignItems: 'center', justifyContent: 'center' }, languageSelected: { backgroundColor: theme.colors.gold, borderColor: theme.colors.gold }, languageText: { color: theme.colors.cream, fontWeight: '900' }, languageTextSelected: { color: theme.colors.ink },
  reset: { height: 72, borderRadius: 16, backgroundColor: '#24184A', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, gap: 12 }, resetTextWrap: { flex: 1 }, resetTitle: { color: theme.colors.coral, fontWeight: '900' }, resetDesc: { color: theme.colors.muted, fontSize: 12, marginTop: 4 },
});
