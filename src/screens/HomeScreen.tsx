import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Text, Button, ProgressBar, Chip, Snackbar } from 'react-native-paper';
import { Feather } from '@expo/vector-icons';
import { QuizEngine } from '../services/quiz';
import { StorageService } from '../services/storage';
import { Question, UserSettings, StatsEntry } from '../types';
import { useResponsiveLayout } from '../utils/responsive';

const todayKey = (): string => new Date().toISOString().split('T')[0];

const countToday = (stats: StatsEntry[]): number =>
  stats.filter((entry) => entry.answeredAt.startsWith(todayKey())).length;

const todayAnsweredIds = (stats: StatsEntry[]): Set<string> => {
  const today = todayKey();
  return new Set(stats.filter((e) => e.answeredAt.startsWith(today)).map((e) => e.questionId));
};

export const HomeScreen = () => {
  const { contentMaxWidth } = useResponsiveLayout();
  const [question, setQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState<UserSettings>({
    dailyTarget: 3, reminderTimes: ['09:00', '13:00', '18:00'],
    country: 'AT', language: 'de', regionBias: 'balanced',
  });
  const [stats, setStats] = useState<StatsEntry[]>([]);
  const [answered, setAnswered] = useState(false);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const loadData = async () => {
    setLoading(true);
    const loadedSettings = await StorageService.getSettings();
    setSettings(loadedSettings);
    const loadedStats = await StorageService.getStats();
    setStats(loadedStats);
    setLoading(false);
  };

  const loadQuestion = async () => {
    if (countToday(stats) >= settings.dailyTarget) {
      setQuestion(null);
      return;
    }
    setLoading(true);
    const answeredIds = todayAnsweredIds(stats);
    const q = await QuizEngine.fetchQuestion(settings, answeredIds);
    setQuestion(q);
    setAnswered(false);
    setSelectedChoiceId(null);
    setLastAnswerCorrect(null);
    setLoading(false);
  };

  useEffect(() => {
    (async () => { await loadData(); })();
  }, []);

  useEffect(() => {
    if (!loading) { loadQuestion(); }
  }, [settings.dailyTarget, stats.length]);

  const answer = async (choiceId: string) => {
    if (!question || answered) return;
    const correct = QuizEngine.evaluate(question, choiceId);
    setAnswered(true);
    setSelectedChoiceId(choiceId);
    setLastAnswerCorrect(correct);

    const entry = QuizEngine.makeStatsEntry(question, correct);
    await StorageService.addStatsEntry(entry);
    const newStats = await StorageService.getStats();
    setStats(newStats);

    const lang = settings.language;
    setSnackbarMessage(
      correct
        ? (lang === 'de' ? 'Richtig! Gut gemacht!' : 'Correct! Well done!')
        : (lang === 'de' ? 'Leider falsch.' : 'Wrong answer.'),
    );
    setSnackbarVisible(true);
  };

  const getChoiceStyle = (choiceId: string) => {
    if (!answered || !question) return styles.choiceDefault;
    if (choiceId === question.answerId) return styles.choiceCorrect;
    if (choiceId === selectedChoiceId && choiceId !== question.answerId) return styles.choiceWrong;
    return styles.choiceDefault;
  };

  const getChoiceLabelStyle = (choiceId: string) => {
    if (!answered || !question) return styles.choiceLabelDefault;
    if (choiceId === question.answerId) return styles.choiceLabelCorrect;
    if (choiceId === selectedChoiceId && choiceId !== question.answerId) return styles.choiceLabelWrong;
    return styles.choiceLabelDefault;
  };

  const answeredToday = countToday(stats);
  const progress = Math.min(answeredToday / settings.dailyTarget, 1);
  const de = settings.language === 'de';

  if (loading) {
    return (
      <View style={styles.center}>
        <ProgressBar indeterminate color="#1565C0" style={{ width: 200 }} />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={[styles.container, contentMaxWidth ? { alignSelf: 'center', width: '100%', maxWidth: contentMaxWidth } : undefined]}>
        {/* Progress Card */}
        <Card style={styles.progressCard}>
          <Card.Content>
            <View style={styles.progressHeader}>
              <Feather name="target" size={20} color="#1565C0" />
              <Text variant="titleMedium" style={styles.progressTitle}>
                {de ? 'Tägliches Ziel' : 'Daily Goal'}
              </Text>
            </View>
            <ProgressBar progress={progress} color="#1565C0" style={styles.progressBar} />
            <Text variant="bodyMedium" style={styles.progressText}>
              {answeredToday} / {settings.dailyTarget}{' '}
              {de ? 'Fragen beantwortet' : 'questions answered'}
            </Text>
          </Card.Content>
        </Card>

        {/* Goal Reached */}
        {answeredToday >= settings.dailyTarget ? (
          <Card style={styles.doneCard}>
            <Card.Content style={styles.doneContent}>
              <Feather name="check-circle" size={48} color="#26A69A" />
              <Text variant="headlineSmall" style={styles.doneTitle}>
                {de ? 'Ziel erreicht!' : 'Goal reached!'}
              </Text>
              <Text variant="bodyMedium" style={styles.doneText}>
                {de
                  ? 'Komm morgen wieder für neue Fragen.'
                  : 'Come back tomorrow for new questions.'}
              </Text>
            </Card.Content>
          </Card>
        ) : (
          question && (
            <Card style={styles.questionCard}>
              <Card.Content>
                <Chip icon="book-open-variant" style={styles.categoryChip} textStyle={styles.categoryText}>
                  {question.category}
                </Chip>
                <Text variant="titleLarge" style={styles.questionTitle}>
                  {question.question}
                </Text>

                {question.choices.map((choice) => (
                  <Button
                    key={choice.id}
                    mode={answered && choice.id === question.answerId ? 'contained' : 'outlined'}
                    onPress={() => answer(choice.id)}
                    disabled={answered}
                    style={[styles.choiceButton, getChoiceStyle(choice.id)]}
                    labelStyle={getChoiceLabelStyle(choice.id)}
                  >
                    {choice.text}
                  </Button>
                ))}

                {answered && lastAnswerCorrect !== null && (
                  <View style={[styles.feedbackContainer, lastAnswerCorrect ? styles.feedbackBgCorrect : styles.feedbackBgWrong]}>
                    <Feather
                      name={lastAnswerCorrect ? 'check-circle' : 'x-circle'}
                      size={20}
                      color={lastAnswerCorrect ? '#2E7D32' : '#C62828'}
                    />
                    <Text style={[styles.feedbackText, lastAnswerCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}>
                      {lastAnswerCorrect
                        ? (de ? 'Richtig!' : 'Correct!')
                        : (de
                          ? `Falsch. Richtige Antwort: ${question.choices.find((c) => c.id === question.answerId)?.text}`
                          : `Wrong. Correct answer: ${question.choices.find((c) => c.id === question.answerId)?.text}`)}
                    </Text>
                  </View>
                )}

                {answered && (
                  <Button
                    mode="contained"
                    onPress={loadQuestion}
                    style={styles.nextButton}
                    icon="arrow-right"
                    buttonColor="#1565C0"
                  >
                    {de ? 'Nächste Frage' : 'Next Question'}
                  </Button>
                )}
              </Card.Content>
            </Card>
          )
        )}
      </ScrollView>

      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={2500}
        action={{ label: 'OK', onPress: () => setSnackbarVisible(false) }}
      >
        {snackbarMessage}
      </Snackbar>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { padding: 16, paddingTop: 24, paddingBottom: 32 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F7FA' },
  progressCard: { marginBottom: 16, borderRadius: 12 },
  progressHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  progressTitle: { marginLeft: 8, color: '#1565C0' },
  progressBar: { height: 8, borderRadius: 4, marginVertical: 8, backgroundColor: '#E3F2FD' },
  progressText: { color: '#546E7A', textAlign: 'center' },
  doneCard: { marginTop: 24, borderRadius: 12 },
  doneContent: { alignItems: 'center', paddingVertical: 24 },
  doneTitle: { color: '#26A69A', marginTop: 12 },
  doneText: { color: '#546E7A', marginTop: 8, textAlign: 'center' },
  questionCard: { borderRadius: 12 },
  categoryChip: { alignSelf: 'flex-start', marginBottom: 12, backgroundColor: '#E3F2FD' },
  categoryText: { color: '#1565C0', fontSize: 12 },
  questionTitle: { marginBottom: 20, color: '#212121', lineHeight: 28 },
  choiceButton: { marginBottom: 10, borderRadius: 8, borderWidth: 1.5 },
  choiceDefault: { borderColor: '#B0BEC5', backgroundColor: '#FFFFFF' },
  choiceCorrect: { borderColor: '#2E7D32', backgroundColor: '#E8F5E9' },
  choiceWrong: { borderColor: '#C62828', backgroundColor: '#FFEBEE' },
  choiceLabelDefault: { color: '#37474F' },
  choiceLabelCorrect: { color: '#2E7D32', fontWeight: 'bold' },
  choiceLabelWrong: { color: '#C62828' },
  feedbackContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 16, padding: 12, borderRadius: 8 },
  feedbackBgCorrect: { backgroundColor: '#E8F5E9' },
  feedbackBgWrong: { backgroundColor: '#FFEBEE' },
  feedbackText: { marginLeft: 8, fontSize: 15, flex: 1 },
  feedbackCorrect: { color: '#2E7D32' },
  feedbackWrong: { color: '#C62828' },
  nextButton: { marginTop: 16, borderRadius: 8 },
});
