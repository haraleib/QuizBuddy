import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatsEntry, UserSettings, OnboardingStatus } from '../types';

const STATS_KEY = '@quizbuddy:stats';
const SETTINGS_KEY = '@quizbuddy:settings';
const ONBOARDING_KEY = '@quizbuddy:onboarding';

const DEFAULT_SETTINGS: UserSettings = {
  dailyTarget: 3,
  reminderTimes: ['09:00', '13:00', '18:00'],
  country: 'AT',
  language: 'de',
  regionBias: 'balanced',
};

export const StorageService = {
  getStats: async (): Promise<StatsEntry[]> => {
    const raw = await AsyncStorage.getItem(STATS_KEY);
    if (!raw) return [];
    try {
      return JSON.parse(raw) as StatsEntry[];
    } catch {
      return [];
    }
  },

  addStatsEntry: async (entry: StatsEntry) => {
    const stats = await StorageService.getStats();
    stats.unshift(entry);
    await AsyncStorage.setItem(STATS_KEY, JSON.stringify(stats.slice(0, 500)));
  },

  getSettings: async (): Promise<UserSettings> => {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    try {
      const stored = JSON.parse(raw);
      // Merge with defaults so old settings gain new fields
      return { ...DEFAULT_SETTINGS, ...stored };
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  },

  setSettings: async (settings: UserSettings) => {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  },

  getOnboardingStatus: async (): Promise<OnboardingStatus> => {
    const raw = await AsyncStorage.getItem(ONBOARDING_KEY);
    if (!raw) return { completed: false, version: 0 };
    try {
      return JSON.parse(raw) as OnboardingStatus;
    } catch {
      return { completed: false, version: 0 };
    }
  },

  clearStats: async (): Promise<void> => {
    await AsyncStorage.removeItem(STATS_KEY);
  },

  setOnboardingComplete: async () => {
    const status: OnboardingStatus = { completed: true, version: 1 };
    await AsyncStorage.setItem(ONBOARDING_KEY, JSON.stringify(status));
  },
};
