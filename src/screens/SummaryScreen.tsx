import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, Alert } from 'react-native';
import { Card, Text, Button, Divider } from 'react-native-paper';
import { Feather } from '@expo/vector-icons';
import { StorageService } from '../services/storage';
import { SharingService } from '../services/sharing';
import { StatsEntry } from '../types';
import { AdBanner } from '../components/AdBanner';
import { RESET_STATS_ENABLED } from '../config/features';
import { useResponsiveLayout } from '../utils/responsive';

export const SummaryScreen = () => {
  const { contentMaxWidth, numColumns } = useResponsiveLayout();
  const [stats, setStats] = useState<StatsEntry[]>([]);
  const [language, setLanguage] = useState<'de' | 'en'>('de');

  const refresh = useCallback(async () => {
    const entries = await StorageService.getStats();
    setStats(entries);
    const settings = await StorageService.getSettings();
    setLanguage(settings.language);
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const correctCount = stats.filter((s) => s.correct).length;
  const missedCount = stats.filter((s) => !s.correct).length;
  const total = stats.length;
  const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  const de = language === 'de';

  const handleReset = () => {
    Alert.alert(
      de ? 'Statistik zurücksetzen' : 'Reset Statistics',
      de ? 'Alle Statistiken werden gelöscht. Fortfahren?' : 'All statistics will be deleted. Continue?',
      [
        { text: de ? 'Abbrechen' : 'Cancel', style: 'cancel' },
        {
          text: de ? 'Zurücksetzen' : 'Reset',
          style: 'destructive',
          onPress: async () => {
            await StorageService.clearStats();
            await refresh();
          },
        },
      ],
    );
  };

  const handleShareStats = () => {
    SharingService.shareStats(stats, language);
  };

  const handleShareWhatsApp = () => {
    SharingService.shareStats(stats, language, true);
  };

  const metrics = [
    { icon: 'check-circle' as const, color: '#2E7D32', value: correctCount, label: de ? 'Richtig' : 'Correct', accent: '#E8F5E9' },
    { icon: 'x-circle' as const, color: '#C62828', value: missedCount, label: de ? 'Falsch' : 'Wrong', accent: '#FFEBEE' },
    { icon: 'hash' as const, color: '#1565C0', value: total, label: de ? 'Gesamt' : 'Total', accent: '#E3F2FD' },
    { icon: 'percent' as const, color: '#1565C0', value: `${accuracy}%`, label: de ? 'Genauigkeit' : 'Accuracy', accent: '#E3F2FD' },
  ];

  return (
    <View style={styles.root}>
      <FlatList
        data={stats.slice(0, 20)}
        keyExtractor={(item, index) => `${item.questionId}-${index}`}
        contentContainerStyle={[styles.container, contentMaxWidth ? { alignSelf: 'center', width: '100%', maxWidth: contentMaxWidth } : undefined]}
        ListHeaderComponent={
          <>
            <Text variant="headlineSmall" style={styles.pageTitle}>
              {de ? 'Statistiken' : 'Statistics'}
            </Text>

            {/* Metric cards */}
            <View style={styles.metricsGrid}>
              {metrics.map((m) => (
                <Card key={m.label} style={[styles.metricCard, { borderLeftColor: m.color, borderLeftWidth: 3 }]}>
                  <Card.Content style={styles.metricContent}>
                    <Feather name={m.icon} size={24} color={m.color} />
                    <Text variant="headlineMedium" style={styles.metricNumber}>{m.value}</Text>
                    <Text variant="labelSmall" style={styles.metricLabel}>{m.label}</Text>
                  </Card.Content>
                </Card>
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
              >
                WhatsApp
              </Button>
            </View>

            <AdBanner />

            {/* Reset */}
            {RESET_STATS_ENABLED && total > 0 && (
              <Button
                mode="text"
                icon="delete-outline"
                onPress={handleReset}
                textColor="#C62828"
                style={styles.resetButton}
              >
                {de ? 'Statistik zurücksetzen' : 'Reset Statistics'}
              </Button>
            )}

            <Divider style={styles.divider} />

            <Text variant="titleMedium" style={styles.historyTitle}>
              {de ? 'Letzte Antworten' : 'Recent Answers'}
            </Text>

            {stats.length === 0 && (
              <Text variant="bodyMedium" style={styles.emptyText}>
                {de ? 'Noch keine Antworten.' : 'No answers yet.'}
              </Text>
            )}
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.historyRow}>
            <Feather name={item.correct ? 'check' : 'x'} size={16} color={item.correct ? '#2E7D32' : '#C62828'} />
            <Text variant="bodyMedium" style={styles.historyDate}>
              {new Date(item.answeredAt).toLocaleDateString()}
            </Text>
            <Text variant="labelMedium" style={item.correct ? styles.historyCorrect : styles.historyWrong}>
              {item.correct ? (de ? 'Richtig' : 'Correct') : (de ? 'Falsch' : 'Wrong')}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { padding: 16, paddingTop: 24, paddingBottom: 32 },
  pageTitle: { textAlign: 'center', marginBottom: 16, color: '#1565C0' },
  metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4, marginBottom: 16 },
  metricCard: { width: '46%', marginHorizontal: '2%', marginBottom: 8, borderRadius: 12 },
  metricContent: { alignItems: 'center', paddingVertical: 12 },
  metricNumber: { fontWeight: 'bold', color: '#212121', marginTop: 4 },
  metricLabel: { color: '#78909C', marginTop: 2 },
  shareRow: { flexDirection: 'row', justifyContent: 'center', gap: 12, marginBottom: 12 },
  shareButton: { borderRadius: 8, flex: 1 },
  resetButton: { marginBottom: 8 },
  divider: { marginVertical: 12 },
  historyTitle: { color: '#1565C0', marginBottom: 8 },
  emptyText: { color: '#90A4AE', textAlign: 'center', marginTop: 16 },
  historyRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#ECEFF1' },
  historyDate: { flex: 1, marginLeft: 8, color: '#546E7A' },
  historyCorrect: { color: '#2E7D32', fontWeight: '600' },
  historyWrong: { color: '#C62828', fontWeight: '600' },
});
