import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { Animated, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { CharacterArt } from '../components/CharacterArt';
import { theme } from '../theme/theme';

const splashScale = new Animated.Value(.7);
const splashOpacity = new Animated.Value(0);

export default function Splash() {
  useEffect(() => {
    Animated.parallel([
      Animated.spring(splashScale, { toValue: 1, useNativeDriver: true }),
      Animated.timing(splashOpacity, { toValue: 1, duration: 700, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.page}>
      <Animated.View style={[styles.hero, { opacity: splashOpacity, transform: [{ scale: splashScale }] }]}>
        <View style={styles.spotlight} />
        <View style={styles.artRow}>
          <CharacterArt role="thief" size={150} />
          <CharacterArt role="police" size={150} />
        </View>
        <Text style={styles.title}>KALLANUM</Text>
        <Text style={styles.titleGold}>POLICUM</Text>
        <Text style={styles.subtitle}>കള്ളനും പോലീസും</Text>
      </Animated.View>
      <Pressable style={({ pressed }) => [styles.button, pressed && { transform: [{ scale: .97 }] }]} onPress={() => router.replace('/home')}>
        <Text style={styles.buttonText}>START GAME</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.colors.midnight, alignItems: 'center', justifyContent: 'space-between', paddingVertical: 48, paddingHorizontal: 24 },
  hero: { alignItems: 'center', width: '100%', marginTop: 28 },
  spotlight: { position: 'absolute', top: 20, width: 260, height: 260, borderRadius: 130, backgroundColor: '#F5C45118' },
  artRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  title: { color: theme.colors.cream, fontSize: 42, fontWeight: '900', letterSpacing: 2 },
  titleGold: { color: theme.colors.gold, fontSize: 42, fontWeight: '900', letterSpacing: 2, marginTop: -8 },
  subtitle: { color: theme.colors.muted, fontSize: 20, marginTop: 8 },
  button: { backgroundColor: theme.colors.gold, height: 58, width: '100%', borderRadius: theme.radius.pill, alignItems: 'center', justifyContent: 'center', elevation: 8 },
  buttonText: { color: theme.colors.ink, fontWeight: '900', letterSpacing: 1.2, fontSize: 16 },
});
