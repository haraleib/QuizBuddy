import { Share, Platform, Linking } from 'react-native';
import { StatsEntry } from '../types';

const APP_URL = 'https://quizbuddy.app';

const buildStatsText = (stats: StatsEntry[], language: 'de' | 'en'): string => {
  const total = stats.length;
  const correct = stats.filter((s) => s.correct).length;
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

  if (language === 'de') {
    return (
      `🧠 Meine QuizBuddy Statistik:\n` +
      `${total} Fragen beantwortet\n` +
      `${correct} richtig (${accuracy}% Genauigkeit)\n\n` +
      `Teste auch dein Wissen: ${APP_URL}`
    );
  }
  return (
    `🧠 My QuizBuddy Stats:\n` +
    `${total} questions answered\n` +
    `${correct} correct (${accuracy}% accuracy)\n\n` +
    `Test your knowledge too: ${APP_URL}`
  );
};

const buildInviteText = (language: 'de' | 'en'): string => {
  if (language === 'de') {
    return (
      `🎓 Probier QuizBuddy aus!\n` +
      `Täglich dein Allgemeinwissen testen — eine Frage nach der anderen.\n\n` +
      `Download: ${APP_URL}`
    );
  }
  return (
    `🎓 Try QuizBuddy!\n` +
    `Test your general knowledge daily — one question at a time.\n\n` +
    `Download: ${APP_URL}`
  );
};

const shareViaWhatsApp = async (text: string): Promise<boolean> => {
  const encoded = encodeURIComponent(text);
  const url = `whatsapp://send?text=${encoded}`;
  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
      return true;
    }
  } catch {
    // WhatsApp not available
  }
  return false;
};

const shareGeneral = async (message: string): Promise<void> => {
  try {
    await Share.share(
      Platform.OS === 'ios' ? { message } : { message, title: 'QuizBuddy' }
    );
  } catch {
    // User cancelled or share not available
  }
};

export const SharingService = {
  shareStats: async (stats: StatsEntry[], language: 'de' | 'en', preferWhatsApp = false): Promise<void> => {
    const text = buildStatsText(stats, language);
    if (preferWhatsApp) {
      const sent = await shareViaWhatsApp(text);
      if (sent) return;
    }
    await shareGeneral(text);
  },

  inviteFriends: async (language: 'de' | 'en', preferWhatsApp = false): Promise<void> => {
    const text = buildInviteText(language);
    if (preferWhatsApp) {
      const sent = await shareViaWhatsApp(text);
      if (sent) return;
    }
    await shareGeneral(text);
  },
};
