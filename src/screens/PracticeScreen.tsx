import React, { useEffect, useState, useCallback, useRef } from 'react';
import { View, StyleSheet, ScrollView, Animated } from 'react-native';
import { Text, Button, Chip, Surface } from 'react-native-paper';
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
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const fadeIn = useCallback(() => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const loadQuestion = useCallback(async (s: UserSettings, answeredIds: Set<string>) => {
    setLoading(true);
    const q = await QuizEngine.fetchQuestion(s, answeredIds);
    setQuestion(q);
    setAnswered(false);
    setSelectedChoiceId(null);
    setLastAnswerCorrect(null);
    setLoading(false);
    fadeIn();
  }, [fadeIn]);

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

  const getChoiceIcon = (choiceId: string): string | null => {
    if (!answered || !question) return null;
    if (choiceId === question.answerId) return 'check-circle';
    if (choiceId === selectedChoiceId && choiceId !== question.answerId) return 'x-circle';
    return null;
  };

  const de = settings.language === 'de';
  const accuracy = sessionCount > 0 ? Math.round((sessionCorrect / sessionCount) * 100) : 0;

  if (loading && !question) {
    return (
      <View style={styles.center}>
        <View style={styles.loadingContainer}>
          <Feather name="loader" size={32} color="#26A69A" />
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
          <Text variant="headlineMedium" style={styles.headerTitle}>
            {de ? 'Übungsmodus' : 'Practice Mode'}
          </Text>
          <Text variant="bodyMedium" style={styles.headerSubtitle}>
            {de
              ? 'Übe so viel du willst — zählt nicht zur Statistik'
              : 'Practice freely — doesn\'t count towards stats'}
          </Text>
        </View>

        {/* Session stats bar */}
        {sessionCount > 0 && (
          <Surface style={styles.sessionCard} elevation={1}>
            <View style={styles.sessionRow}>
              <View style={styles.sessionStatItem}>
                <Text style={styles.sessionStatNumber}>{sessionCount}</Text>
                <Text style={styles.sessionStatLabel}>{de ? 'Fragen' : 'Questions'}</Text>
              </View>
              <View style={styles.sessionDivider} />
              <View style={styles.sessionStatItem}>
                <Text style={[styles.sessionStatNumber, { color: '#22C55E' }]}>{sessionCorrect}</Text>
                <Text style={styles.sessionStatLabel}>{de ? 'Richtig' : 'Correct'}</Text>
              </View>
              <View style={styles.sessionDivider} />
              <View style={styles.sessionStatItem}>
                <Text style={[styles.sessionStatNumber, { color: '#1565C0' }]}>{accuracy}%</Text>
                <Text style={styles.sessionStatLabel}>{de ? 'Quote' : 'Rate'}</Text>
              </View>
              <Button compact mode="text" onPress={handleReset} textColor="#9CA3AF" icon="refresh">
                {de ? 'Neu' : 'Reset'}
              </Button>
            </View>
          </Surface>
        )}

        {/* Question card */}
        <Animated.View style={{ opacity: fadeAnim }}>
          {question && (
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
                      onPress={() => handleAnswer(choice.id)}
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
                  onPress={handleNext}
                  style={styles.nextButton}
                  contentStyle={styles.nextButtonContent}
                  icon="arrow-right"
                  buttonColor="#26A69A"
                >
                  {de ? 'Nächste Frage' : 'Next Question'}
                </Button>
              )}
            </Surface>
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
  headerTitle: { color: '#1A1C1E', fontWeight: '700', letterSpacing: -0.5 },
  headerSubtitle: { color: '#78909C', marginTop: 2 },

  // Session stats
  sessionCard: {
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  sessionRow: { flexDirection: 'row', alignItems: 'center' },
  sessionStatItem: { flex: 1, alignItems: 'center' },
  sessionStatNumber: { fontSize: 20, fontWeight: '800', color: '#1A1C1E', letterSpacing: -0.5 },
  sessionStatLabel: { fontSize: 11, color: '#9CA3AF', fontWeight: '500', marginTop: 1 },
  sessionDivider: { width: 1, height: 28, backgroundColor: '#F0F2F5' },

  // Question
  questionCard: {
    borderRadius: 16,
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  categoryChip: {
    alignSelf: 'flex-start',
    marginBottom: 16,
    backgroundColor: '#F0FDFA',
    borderRadius: 8,
  },
  categoryText: { color: '#26A69A', fontSize: 12, fontWeight: '600' },
  questionTitle: {
    color: '#1A1C1E',
    fontWeight: '600',
    lineHeight: 30,
    marginBottom: 24,
    letterSpacing: -0.3,
  },

  // Choices
  choicesContainer: { gap: 10 },
  choiceButton: { borderRadius: 12, borderWidth: 1.5 },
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
