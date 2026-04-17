import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Card, Title, Paragraph, Text } from 'react-native-paper';
import { Feather } from '@expo/vector-icons';
import { StorageService } from '../services/storage';
import { StatsEntry, UserSettings } from '../types';
import { AdBanner } from '../components/AdBanner';

export const SummaryScreen = () => {
  const [stats, setStats] = useState<StatsEntry[]>([]);
  const [language, setLanguage] = useState<'de' | 'en'>('de');

  const refresh = async () => {
    const entries = await StorageService.getStats();
    setStats(entries);
    const settings = await StorageService.getSettings();
    setLanguage(settings.language);
  };

  useEffect(() => { refresh(); }, []);

  const correctCount = stats.filter((s) => s.correct).length;
  const missedCount = stats.filter((s) => !s.correct).length;
  const total = stats.length;
  const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  const de = language === 'de';

  return (
    <View style={styles.container}>
      <Title style={styles.pageTitle}>{de ? 'Statistiken' : 'Statistics'}</Title>

      {/* Metric Cards Row */}
      <View style={styles.metricsRow}>
        <Card style={[styles.metricCard, styles.metricCorrect]}>
          <Card.Content style={styles.metricContent}>
            <Feather name="check-circle" size={24} color="#2E7D32" />
            <Text style={styles.metricNumber}>{correctCount}</Text>
            <Text style={styles.metricLabel}>{de ? 'Richtig' : 'Correct'}</Text>
          </Card.Content>
        </Card>
        <Card style={[styles.metricCard, styles.metricWrong]}>
          <Card.Content style={styles.metricContent}>
            <Feather name="x-circle" size={24} color="#C62828" />
            <Text style={styles.metricNumber}>{missedCount}</Text>
            <Text style={styles.metricLabel}>{de ? 'Falsch' : 'Wrong'}</Text>
          </Card.Content>
        </Card>
      </View>

      <View style={styles.metricsRow}>
        <Card style={styles.metricCard}>
          <Card.Content style={styles.metricContent}>
            <Feather name="hash" size={24} color="#1565C0" />
            <Text style={styles.metricNumber}>{total}</Text>
            <Text style={styles.metricLabel}>{de ? 'Gesamt' : 'Total'}</Text>
          </Card.Content>
        </Card>
        <Card style={styles.metricCard}>
          <Card.Content style={styles.metricContent}>
            <Feather name="percent" size={24} color="#1565C0" />
            <Text style={styles.metricNumber}>{accuracy}%</Text>
            <Text style={styles.metricLabel}>{de ? 'Genauigkeit' : 'Accuracy'}</Text>
          </Card.Content>
        </Card>
      </View>

      {/* Ad banner */}
      <AdBanner />

      {/* History */}
      <Card style={styles.historyCard}>
        <Card.Content>
          <Title style={styles.historyTitle}>{de ? 'Letzte Antworten' : 'Recent Answers'}</Title>
          {stats.length === 0 ? (
            <Paragraph style={styles.emptyText}>
              {de ? 'Noch keine Antworten.' : 'No answers yet.'}
            </Paragraph>
          ) : (
            <FlatList
              data={stats.slice(0, 20)}
              keyExtractor={(item, index) => `${item.questionId}-${index}`}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <View style={styles.historyRow}>
                  <Feather
                    name={item.correct ? 'check' : 'x'}
                    size={16}
                    color={item.correct ? '#2E7D32' : '#C62828'}
                  />
                  <Text style={styles.historyDate}>
                    {new Date(item.answeredAt).toLocaleDateString()}
                  </Text>
                  <Text style={[styles.historyResult, item.correct ? styles.historyCorrect : styles.historyWrong]}>
                    {item.correct ? (de ? 'Richtig' : 'Correct') : (de ? 'Falsch' : 'Wrong')}
                  </Text>
                </View>
              )}
            />
          )}
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 24,
    backgroundColor: '#F5F7FA',
  },
  pageTitle: {
    textAlign: 'center',
    marginBottom: 16,
    color: '#1565C0',
    fontSize: 22,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  metricCard: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 12,
    elevation: 2,
  },
  metricCorrect: {
    borderLeftWidth: 3,
    borderLeftColor: '#2E7D32',
  },
  metricWrong: {
    borderLeftWidth: 3,
    borderLeftColor: '#C62828',
  },
  metricContent: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  metricNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#212121',
    marginTop: 4,
  },
  metricLabel: {
    fontSize: 12,
    color: '#78909C',
    marginTop: 2,
  },
  historyCard: {
    flex: 1,
    borderRadius: 12,
    elevation: 2,
  },
  historyTitle: {
    fontSize: 16,
    color: '#1565C0',
    marginBottom: 8,
  },
  emptyText: {
    color: '#90A4AE',
    textAlign: 'center',
    marginTop: 16,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ECEFF1',
  },
  historyDate: {
    flex: 1,
    marginLeft: 8,
    color: '#546E7A',
    fontSize: 14,
  },
  historyResult: {
    fontSize: 14,
    fontWeight: '600',
  },
  historyCorrect: {
    color: '#2E7D32',
  },
  historyWrong: {
    color: '#C62828',
  },
});
