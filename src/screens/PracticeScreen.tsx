import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Text, Button, Chip, ProgressBar, Snackbar } from 'react-native-paper';
import { Feather } from '@expo/vector-icons';
import { QuizEngine } from '../services/quiz';
import { StorageService } from '../services/storage';
import { Question, UserSettings } from '../types';
import { useResponsiveLayout } from '../utils/responsive';

export const PracticeScreen = () => {
  const { contentMaxWidth } = useResponsiveLayout();
  const [question, setQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState<UserSettings>({
    dailyTarget: 3, reminderTimes: ['09:00'], country: 'AT', language: 'de', regionBias: 'balanced',
  });
  const [answered, setAnswered] = useState(false);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);
  const [sessionAnsweredIds, setSessionAnsweredIds] = useState<Set<string>>(new Set());
  const [sessionCount, setSessionCount] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const loadQuestion = useCallback(async (s: UserSettings, answeredIds: Set<string>) => {
    setLoading(true);
    const q = await QuizEngine.fetchQuestion(s, answeredIds);
    setQuestion(q);
    setAnswered(false);
    setSelectedChoiceId(null);
    setLastAnswerCorrect(null);
    setLoading(false);
  }, []);

  useEffect(() => {
    (async () => {
      const loaded = await StorageService.getSettings();
      setSettings(loaded);
      await loadQuestion(loaded, new Set());
    })();
  }, [loadQuestion]);

  const handleAnswer = (choiceId: string) => {
    if (!question || answered) return;
    const correct = QuizEngine.evaluate(question, choiceId);
    setAnswered(true);
    setSelectedChoiceId(choiceId);
    setLastAnswerCorrect(correct);
    setSessionCount((c) => c + 1);
    if (correct) setSessionCorrect((c) => c + 1);

    const newAnswered = new Set(sessionAnsweredIds);
    newAnswered.add(question.id);
    setSessionAnsweredIds(newAnswered);

    const lang = settings.language;
    setSnackbarMessage(
      correct
        ? (lang === 'de' ? 'Richtig! Gut gemacht!' : 'Correct! Well done!')
        : (lang === 'de' ? 'Leider falsch.' : 'Wrong answer.'),
    );
    setSnackbarVisible(true);
  };

  const handleNext = () => {
    loadQuestion(settings, sessionAnsweredIds);
  };

  const handleReset = () => {
    setSessionAnsweredIds(new Set());
    setSessionCount(0);
    setSessionCorrect(0);
    loadQuestion(settings, new Set());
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
        {/* Practice header */}
        <Card style={styles.headerCard}>
          <Card.Content style={styles.headerContent}>
            <View style={styles.headerRow}>
              <Feather name="repeat" size={20} color="#26A69A" />
              <Text variant="titleMedium" style={styles.headerTitle}>
                {de ? 'Übungsmodus' : 'Practice Mode'}
              </Text>
            </View>
            <Text variant="bodySmall" style={styles.headerSubtitle}>
              {de
                ? 'Übe so viel du willst — zählt nicht zur Statistik.'
                : 'Practice as much as you want — does not count towards stats.'}
            </Text>
            {sessionCount > 0 && (
              <View style={styles.sessionStats}>
                <Chip icon="check" compact style={styles.sessionChip}>
                  {sessionCorrect}/{sessionCount}
                </Chip>
                <Button compact mode="text" onPress={handleReset} textColor="#90A4AE">
                  {de ? 'Neu starten' : 'Restart'}
                </Button>
              </View>
            )}
          </Card.Content>
        </Card>

        {/* Question card */}
        {question && (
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
                  onPress={() => handleAnswer(choice.id)}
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
                  onPress={handleNext}
                  style={styles.nextButton}
                  icon="arrow-right"
                  buttonColor="#26A69A"
                >
                  {de ? 'Nächste Frage' : 'Next Question'}
                </Button>
              )}
            </Card.Content>
          </Card>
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
  headerCard: { marginBottom: 16, borderRadius: 12, borderLeftWidth: 4, borderLeftColor: '#26A69A' },
  headerContent: { paddingVertical: 12 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  headerTitle: { marginLeft: 8, color: '#26A69A', fontWeight: '600' },
  headerSubtitle: { color: '#78909C', marginTop: 2 },
  sessionStats: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  sessionChip: { backgroundColor: '#E8F5E9', marginRight: 8 },
  questionCard: { borderRadius: 12 },
  categoryChip: { alignSelf: 'flex-start', marginBottom: 12, backgroundColor: '#E8F5E9' },
  categoryText: { color: '#26A69A', fontSize: 12 },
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
