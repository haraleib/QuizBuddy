import React, { useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, Alert, Platform } from 'react-native';
import { Text, Button, Surface, Divider } from 'react-native-paper';
import { Feather } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { StorageService } from '../services/storage';
import { SharingService } from '../services/sharing';
import { StatsEntry } from '../types';
import { AdBanner } from '../components/AdBanner';
import { RESET_STATS_ENABLED } from '../config/features';
import { useResponsiveLayout } from '../utils/responsive';

export const SummaryScreen = () => {
  const { contentMaxWidth } = useResponsiveLayout();
  const [stats, setStats] = useState<StatsEntry[]>([]);
  const [language, setLanguage] = useState<'de' | 'en'>('de');

  const refresh = useCallback(async () => {
    const entries = await StorageService.getStats();
    setStats(entries);
    const settings = await StorageService.getSettings();
    setLanguage(settings.language);
  }, []);

  // Re-fetch stats every time the tab gains focus
  useFocusEffect(
    useCallback(() => { refresh(); }, [refresh])
  );

  const correctCount = stats.filter((s) => s.correct).length;
  const missedCount = stats.filter((s) => !s.correct).length;
  const total = stats.length;
  const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const streak = (() => {
    let count = 0;
    for (const s of stats) {
      if (s.correct) count++;
      else break;
    }
    return count;
  })();

  const de = language === 'de';

  const handleReset = () => {
    const title = de ? 'Statistik zurücksetzen' : 'Reset Statistics';
    const message = de ? 'Alle Statistiken werden gelöscht. Fortfahren?' : 'All statistics will be deleted. Continue?';

    const doReset = async () => {
      await StorageService.clearStats();
      await refresh();
    };

    if (Platform.OS === 'web') {
      if (window.confirm(`${title}\n\n${message}`)) {
        doReset();
      }
    } else {
      Alert.alert(title, message, [
        { text: de ? 'Abbrechen' : 'Cancel', style: 'cancel' },
        { text: de ? 'Zurücksetzen' : 'Reset', style: 'destructive', onPress: doReset },
      ]);
    }
  };

  const handleShareStats = () => SharingService.shareStats(stats, language);
  const handleShareWhatsApp = () => SharingService.shareStats(stats, language, true);

  const metrics = [
    { icon: 'check-circle' as const, color: '#22C55E', value: correctCount, label: de ? 'Richtig' : 'Correct', bg: '#F0FDF4' },
    { icon: 'x-circle' as const, color: '#EF4444', value: missedCount, label: de ? 'Falsch' : 'Wrong', bg: '#FEF2F2' },
    { icon: 'zap' as const, color: '#F59E0B', value: streak, label: de ? 'Serie' : 'Streak', bg: '#FFFBEB' },
    { icon: 'percent' as const, color: '#1565C0', value: `${accuracy}%`, label: de ? 'Genauigkeit' : 'Accuracy', bg: '#EFF6FF' },
  ];

  return (
    <View style={styles.root}>
      <FlatList
        data={stats.slice(0, 30)}
        keyExtractor={(item, index) => `${item.questionId}-${index}`}
        contentContainerStyle={[
          styles.container,
          contentMaxWidth ? { alignSelf: 'center', width: '100%', maxWidth: contentMaxWidth } : undefined,
        ]}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <Text variant="headlineMedium" style={styles.pageTitle}>
                {de ? 'Statistik' : 'Statistics'}
              </Text>
              <Text variant="bodyMedium" style={styles.pageSubtitle}>
                {total > 0
                  ? (de ? `${total} Fragen beantwortet` : `${total} questions answered`)
                  : (de ? 'Noch keine Antworten' : 'No answers yet')}
              </Text>
            </View>

            {/* Metric cards */}
            <View style={styles.metricsGrid}>
              {metrics.map((m) => (
                <Surface key={m.label} style={[styles.metricCard, { backgroundColor: m.bg }]} elevation={0}>
                  <View style={[styles.metricIconBg, { backgroundColor: m.color + '18' }]}>
                    <Feather name={m.icon} size={18} color={m.color} />
                  </View>
                  <Text style={[styles.metricNumber, { color: m.color }]}>{m.value}</Text>
                  <Text style={styles.metricLabel}>{m.label}</Text>
                </Surface>
              ))}
            </View>

            {/* Share buttons */}
            <View style={styles.shareRow}>
              <Button
                mode="outlined"
                icon="share-variant"
                onPress={handleShareStats}
                style={styles.shareButton}
                textColor="#1565C0"
                contentStyle={styles.shareButtonContent}
              >
                {de ? 'Teilen' : 'Share'}
              </Button>
              <Button
                mode="contained"
                icon="whatsapp"
                onPress={handleShareWhatsApp}
                style={styles.shareButton}
                buttonColor="#25D366"
                textColor="#FFFFFF"
                contentStyle={styles.shareButtonContent}
              >
                WhatsApp
              </Button>
            </View>

            <AdBanner />

            {RESET_STATS_ENABLED && total > 0 && (
              <Button
                mode="text"
                icon="delete-outline"
                onPress={handleReset}
                textColor="#9CA3AF"
                style={styles.resetButton}
                compact
              >
                {de ? 'Statistik zurücksetzen' : 'Reset Statistics'}
              </Button>
            )}

            {stats.length > 0 && (
              <>
                <Divider style={styles.divider} />
                <Text variant="titleSmall" style={styles.historyTitle}>
                  {de ? 'Verlauf' : 'History'}
                </Text>
              </>
            )}
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.historyRow}>
            <View style={[styles.historyDot, item.correct ? styles.historyDotCorrect : styles.historyDotWrong]} />
            <Text variant="bodyMedium" style={styles.historyDate}>
              {new Date(item.answeredAt).toLocaleDateString(de ? 'de-AT' : 'en-US', {
                day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
              })}
            </Text>
            <View style={[styles.historyBadge, item.correct ? styles.historyBadgeCorrect : styles.historyBadgeWrong]}>
              <Text style={[styles.historyBadgeText, item.correct ? styles.historyTextCorrect : styles.historyTextWrong]}>
                {item.correct ? (de ? 'Richtig' : 'Correct') : (de ? 'Falsch' : 'Wrong')}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { padding: 20, paddingTop: 16, paddingBottom: 40 },

  header: { marginBottom: 20 },
  pageTitle: { color: '#1A1C1E', fontWeight: '700', letterSpacing: -0.5 },
  pageSubtitle: { color: '#78909C', marginTop: 2 },

  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  metricCard: {
    width: '48%',
    flexGrow: 1,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
  },
  metricIconBg: {
    width: 32, height: 32, borderRadius: 10,
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 8,
  },
  metricNumber: { fontSize: 24, fontWeight: '800', letterSpacing: -0.5 },
  metricLabel: { color: '#78909C', fontSize: 12, fontWeight: '500', marginTop: 2 },

  shareRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  shareButton: { flex: 1, borderRadius: 12 },
  shareButtonContent: { paddingVertical: 2 },
  resetButton: { marginBottom: 4, alignSelf: 'center' },

  divider: { marginVertical: 16, backgroundColor: '#E8EDF2' },
  historyTitle: { color: '#78909C', fontWeight: '600', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.8, fontSize: 12 },

  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F5',
  },
  historyDot: { width: 8, height: 8, borderRadius: 4 },
  historyDotCorrect: { backgroundColor: '#22C55E' },
  historyDotWrong: { backgroundColor: '#EF4444' },
  historyDate: { flex: 1, marginLeft: 12, color: '#546E7A', fontSize: 13 },
  historyBadge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 6 },
  historyBadgeCorrect: { backgroundColor: '#F0FDF4' },
  historyBadgeWrong: { backgroundColor: '#FEF2F2' },
  historyBadgeText: { fontSize: 12, fontWeight: '600' },
  historyTextCorrect: { color: '#22C55E' },
  historyTextWrong: { color: '#EF4444' },
});
