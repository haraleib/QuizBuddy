import React, { useEffect, useState, useRef, useCallback } from 'react';
import { View, StyleSheet, ScrollView, Animated } from 'react-native';
import { Text, Button, ProgressBar, Chip, Surface } from 'react-native-paper';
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
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [stats, setStats] = useState<StatsEntry[] | null>(null);
  const [answered, setAnswered] = useState(false);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState<boolean | null>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const fadeIn = useCallback(() => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const loadQuestion = useCallback(async (s: UserSettings, currentStats: StatsEntry[]) => {
    if (countToday(currentStats) >= s.dailyTarget) {
      setQuestion(null);
      setLoading(false);
      fadeIn();
      return;
    }
    setLoading(true);
    const answeredIds = todayAnsweredIds(currentStats);
    const q = await QuizEngine.fetchQuestion(s, answeredIds);
    setQuestion(q);
    setAnswered(false);
    setSelectedChoiceId(null);
    setLastAnswerCorrect(null);
    setLoading(false);
    fadeIn();
  }, [fadeIn]);

  // Initial load — passes loaded data directly to loadQuestion (no stale closure)
  useEffect(() => {
    (async () => {
      const loadedSettings = await StorageService.getSettings();
      const loadedStats = await StorageService.getStats();
      setSettings(loadedSettings);
      setStats(loadedStats);
      await loadQuestion(loadedSettings, loadedStats);
    })();
  }, [loadQuestion]);

  const answer = async (choiceId: string) => {
    if (!question || answered || !settings) return;
    const correct = QuizEngine.evaluate(question, choiceId);
    setAnswered(true);
    setSelectedChoiceId(choiceId);
    setLastAnswerCorrect(correct);

    const entry = QuizEngine.makeStatsEntry(question, correct);
    await StorageService.addStatsEntry(entry);
    const newStats = await StorageService.getStats();
    setStats(newStats);
  };

  const nextQuestion = () => {
    if (settings && stats) {
      loadQuestion(settings, stats);
    }
  };

  const getChoiceStyle = (choiceId: string) => {
    if (!answered || !question) return styles.choiceDefault;
    if (choiceId === question.answerId) return styles.choiceCorrect;
    if (choiceId === selectedChoiceId && choiceId !== question.answerId) return styles.choiceWrong;
    return styles.choiceDefault;
  };

  const getChoiceIcon = (choiceId: string): string | null => {
    if (!answered || !question) return null;
    if (choiceId === question.answerId) return 'check-circle';
    if (choiceId === selectedChoiceId && choiceId !== question.answerId) return 'x-circle';
    return null;
  };

  const answeredToday = stats ? countToday(stats) : 0;
  const dailyTarget = settings?.dailyTarget ?? 3;
  const progress = Math.min(answeredToday / dailyTarget, 1);
  const de = settings?.language === 'de' || settings === null;

  if (loading && !question) {
    return (
      <View style={styles.center}>
        <View style={styles.loadingContainer}>
          <Feather name="loader" size={32} color="#1565C0" />
          <Text variant="bodyLarge" style={styles.loadingText}>
            {de ? 'Laden...' : 'Loading...'}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          contentMaxWidth ? { alignSelf: 'center', width: '100%', maxWidth: contentMaxWidth } : undefined,
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text variant="headlineMedium" style={styles.greeting}>
            {de ? 'Dein Quiz' : 'Your Quiz'}
          </Text>
          <Text variant="bodyMedium" style={styles.greetingSub}>
            {de ? 'Fordere dein Wissen heraus' : 'Challenge your knowledge'}
          </Text>
        </View>

        {/* Progress */}
        <Surface style={styles.progressCard} elevation={1}>
          <View style={styles.progressHeader}>
            <View style={styles.progressIconBg}>
              <Feather name="target" size={16} color="#1565C0" />
            </View>
            <View style={styles.progressTextGroup}>
              <Text variant="labelLarge" style={styles.progressTitle}>
                {de ? 'Tagesfortschritt' : 'Daily Progress'}
              </Text>
              <Text variant="bodySmall" style={styles.progressSubtitle}>
                {answeredToday} / {dailyTarget} {de ? 'Fragen' : 'questions'}
              </Text>
            </View>
            <View style={styles.progressBadge}>
              <Text style={styles.progressBadgeText}>
                {Math.round(progress * 100)}%
              </Text>
            </View>
          </View>
          <ProgressBar
            progress={progress}
            color="#1565C0"
            style={styles.progressBar}
          />
        </Surface>

        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Goal Reached */}
          {answeredToday >= dailyTarget ? (
            <Surface style={styles.doneCard} elevation={1}>
              <View style={styles.doneIconBg}>
                <Feather name="award" size={32} color="#FFFFFF" />
              </View>
              <Text variant="titleLarge" style={styles.doneTitle}>
                {de ? 'Geschafft!' : 'All done!'}
              </Text>
              <Text variant="bodyMedium" style={styles.doneText}>
                {de
                  ? 'Du hast dein Tagesziel erreicht.\nKomm morgen wieder!'
                  : 'You reached your daily goal.\nCome back tomorrow!'}
              </Text>
            </Surface>
          ) : (
            question && (
              <Surface style={styles.questionCard} elevation={1}>
                <Chip
                  icon="tag"
                  style={styles.categoryChip}
                  textStyle={styles.categoryText}
                  compact
                >
                  {question.category}
                </Chip>

                <Text variant="titleLarge" style={styles.questionTitle}>
                  {question.question}
                </Text>

                <View style={styles.choicesContainer}>
                  {question.choices.map((choice) => {
                    const icon = getChoiceIcon(choice.id);
                    return (
                      <Button
                        key={choice.id}
                        mode={answered && choice.id === question.answerId ? 'contained' : 'outlined'}
                        onPress={() => answer(choice.id)}
                        disabled={answered}
                        style={[styles.choiceButton, getChoiceStyle(choice.id)]}
                        labelStyle={[
                          styles.choiceLabel,
                          answered && choice.id === question.answerId && styles.choiceLabelCorrect,
                          answered && choice.id === selectedChoiceId && choice.id !== question.answerId && styles.choiceLabelWrong,
                        ]}
                        icon={icon ? icon : undefined}
                        contentStyle={styles.choiceContent}
                      >
                        {choice.text}
                      </Button>
                    );
                  })}
                </View>

                {answered && lastAnswerCorrect !== null && (
                  <View
                    style={[
                      styles.feedbackContainer,
                      lastAnswerCorrect ? styles.feedbackBgCorrect : styles.feedbackBgWrong,
                    ]}
                  >
                    <View style={[styles.feedbackIconBg, lastAnswerCorrect ? styles.feedbackIconCorrect : styles.feedbackIconWrong]}>
                      <Feather
                        name={lastAnswerCorrect ? 'check' : 'x'}
                        size={14}
                        color="#FFFFFF"
                      />
                    </View>
                    <View style={styles.feedbackTextGroup}>
                      <Text style={[styles.feedbackTitle, lastAnswerCorrect ? styles.feedbackTitleCorrect : styles.feedbackTitleWrong]}>
                        {lastAnswerCorrect
                          ? (de ? 'Richtig!' : 'Correct!')
                          : (de ? 'Leider falsch' : 'Incorrect')}
                      </Text>
                      {!lastAnswerCorrect && (
                        <Text style={styles.feedbackAnswer}>
                          {de ? 'Richtige Antwort: ' : 'Correct answer: '}
                          {question.choices.find((c) => c.id === question.answerId)?.text}
                        </Text>
                      )}
                    </View>
                  </View>
                )}

                {answered && (
                  <Button
                    mode="contained"
                    onPress={nextQuestion}
                    style={styles.nextButton}
                    contentStyle={styles.nextButtonContent}
                    icon="arrow-right"
                    buttonColor="#1565C0"
                  >
                    {de ? 'Nächste Frage' : 'Next Question'}
                  </Button>
                )}
              </Surface>
            )
          )}
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F5F7FA' },
  container: { padding: 20, paddingTop: 16, paddingBottom: 40 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F7FA' },
  loadingContainer: { alignItems: 'center', gap: 12 },
  loadingText: { color: '#78909C' },

  // Header
  header: { marginBottom: 20 },
  greeting: { color: '#1A1C1E', fontWeight: '700', letterSpacing: -0.5 },
  greetingSub: { color: '#78909C', marginTop: 2 },

  // Progress
  progressCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  progressHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  progressIconBg: {
    width: 32, height: 32, borderRadius: 8,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center', alignItems: 'center',
  },
  progressTextGroup: { flex: 1, marginLeft: 12 },
  progressTitle: { color: '#1A1C1E', fontWeight: '600' },
  progressSubtitle: { color: '#78909C', marginTop: 1 },
  progressBadge: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 10, paddingVertical: 4,
    borderRadius: 12,
  },
  progressBadgeText: { color: '#1565C0', fontSize: 13, fontWeight: '700' },
  progressBar: { height: 6, borderRadius: 3, backgroundColor: '#E8EDF2' },

  // Done
  doneCard: {
    borderRadius: 16,
    padding: 32,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  doneIconBg: {
    width: 64, height: 64, borderRadius: 32,
    backgroundColor: '#26A69A',
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 16,
  },
  doneTitle: { color: '#1A1C1E', fontWeight: '700', marginBottom: 8 },
  doneText: { color: '#78909C', textAlign: 'center', lineHeight: 22 },

  // Question
  questionCard: {
    borderRadius: 16,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  categoryChip: {
    alignSelf: 'flex-start',
    marginBottom: 16,
    backgroundColor: '#F0F4FF',
    borderRadius: 8,
  },
  categoryText: { color: '#1565C0', fontSize: 12, fontWeight: '600' },
  questionTitle: {
    color: '#1A1C1E',
    fontWeight: '600',
    lineHeight: 30,
    marginBottom: 24,
    letterSpacing: -0.3,
  },

  // Choices
  choicesContainer: { gap: 10 },
  choiceButton: {
    borderRadius: 12,
    borderWidth: 1.5,
  },
  choiceContent: { paddingVertical: 6, justifyContent: 'flex-start' },
  choiceLabel: { color: '#37474F', fontSize: 15, textAlign: 'left' },
  choiceDefault: { borderColor: '#E0E3E8', backgroundColor: '#FAFBFC' },
  choiceCorrect: { borderColor: '#66BB6A', backgroundColor: '#E8F5E9' },
  choiceWrong: { borderColor: '#EF5350', backgroundColor: '#FFEBEE' },
  choiceLabelCorrect: { color: '#2E7D32', fontWeight: '700' },
  choiceLabelWrong: { color: '#C62828', fontWeight: '600' },

  // Feedback
  feedbackContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 20,
    padding: 14,
    borderRadius: 12,
  },
  feedbackBgCorrect: { backgroundColor: '#F1F8E9' },
  feedbackBgWrong: { backgroundColor: '#FFF3E0' },
  feedbackIconBg: {
    width: 24, height: 24, borderRadius: 12,
    justifyContent: 'center', alignItems: 'center',
    marginTop: 1,
  },
  feedbackIconCorrect: { backgroundColor: '#66BB6A' },
  feedbackIconWrong: { backgroundColor: '#EF5350' },
  feedbackTextGroup: { marginLeft: 10, flex: 1 },
  feedbackTitle: { fontSize: 15, fontWeight: '700' },
  feedbackTitleCorrect: { color: '#2E7D32' },
  feedbackTitleWrong: { color: '#E65100' },
  feedbackAnswer: { color: '#5D4037', fontSize: 14, marginTop: 4, lineHeight: 20 },

  // Next
  nextButton: { marginTop: 20, borderRadius: 12 },
  nextButtonContent: { paddingVertical: 4 },
});
