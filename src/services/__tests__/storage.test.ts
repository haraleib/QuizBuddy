import { StorageService } from '../storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

jest.mock('@react-native-async-storage/async-storage');

describe('StorageService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getStats', () => {
    test('should return empty array when no stats exist', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);
      const stats = await StorageService.getStats();
      expect(stats).toEqual([]);
    });

    test('should parse and return stored stats', async () => {
      const mockStats = [
        { questionId: 'q1', answeredAt: '2026-04-02T10:00:00Z', correct: true },
        { questionId: 'q2', answeredAt: '2026-04-02T10:05:00Z', correct: false },
      ];
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(mockStats));
      const stats = await StorageService.getStats();
      expect(stats).toEqual(mockStats);
      expect(AsyncStorage.getItem).toHaveBeenCalledWith('@quizbuddy:stats');
    });

    test('should handle invalid JSON gracefully', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue('invalid json');
      const stats = await StorageService.getStats();
      expect(stats).toEqual([]);
    });
  });

  describe('addStatsEntry', () => {
    test('should add a new stats entry', async () => {
      const entry = { questionId: 'q1', answeredAt: '2026-04-02T10:00:00Z', correct: true };
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);
      await StorageService.addStatsEntry(entry);

      expect(AsyncStorage.setItem).toHaveBeenCalled();
      const call = (AsyncStorage.setItem as jest.Mock).mock.calls[0];
      expect(call[0]).toBe('@quizbuddy:stats');
      expect(JSON.parse(call[1])[0]).toEqual(entry);
    });

    test('should prepend new entry to existing stats', async () => {
      const existing = [{ questionId: 'q1', answeredAt: '2026-04-02T10:00:00Z', correct: true }];
      const newEntry = { questionId: 'q2', answeredAt: '2026-04-02T10:05:00Z', correct: false };
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(existing));
      await StorageService.addStatsEntry(newEntry);

      const call = (AsyncStorage.setItem as jest.Mock).mock.calls[0];
      const saved = JSON.parse(call[1]);
      expect(saved[0]).toEqual(newEntry);
      expect(saved[1]).toEqual(existing[0]);
    });
  });

  describe('getSettings', () => {
    test('should return default settings when none exist', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);
      const settings = await StorageService.getSettings();

      expect(settings.dailyTarget).toBe(3);
      expect(settings.reminderTimes).toEqual(['09:00', '13:00', '18:00']);
      expect(settings.country).toBe('AT');
      expect(settings.language).toBe('de');
      expect(settings.regionBias).toBe('balanced');
    });

    test('should merge old settings with new defaults', async () => {
      // Old settings without new fields
      const oldSettings = { dailyTarget: 5, reminderTimes: ['08:00'] };
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(oldSettings));
      const settings = await StorageService.getSettings();

      expect(settings.dailyTarget).toBe(5);
      expect(settings.reminderTimes).toEqual(['08:00']);
      // New fields get defaults
      expect(settings.country).toBe('AT');
      expect(settings.language).toBe('de');
      expect(settings.regionBias).toBe('balanced');
    });

    test('should parse and return stored settings', async () => {
      const mockSettings = {
        dailyTarget: 5, reminderTimes: ['08:00', '14:00'],
        country: 'DE', language: 'en', regionBias: 'global',
      };
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(mockSettings));
      const settings = await StorageService.getSettings();
      expect(settings).toEqual(mockSettings);
    });
  });

  describe('setSettings', () => {
    test('should save settings to AsyncStorage', async () => {
      const settings = {
        dailyTarget: 5, reminderTimes: ['08:00', '14:00', '20:00'],
        country: 'AT', language: 'de' as const, regionBias: 'balanced' as const,
      };
      await StorageService.setSettings(settings);
      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        '@quizbuddy:settings', JSON.stringify(settings)
      );
    });
  });

  describe('onboarding', () => {
    test('should return not-completed when no onboarding data exists', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);
      const status = await StorageService.getOnboardingStatus();
      expect(status.completed).toBe(false);
    });

    test('should save and return completed onboarding', async () => {
      await StorageService.setOnboardingComplete();
      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        '@quizbuddy:onboarding',
        JSON.stringify({ completed: true, version: 1 })
      );
    });

    test('should parse stored onboarding status', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
        JSON.stringify({ completed: true, version: 1 })
      );
      const status = await StorageService.getOnboardingStatus();
      expect(status.completed).toBe(true);
      expect(status.version).toBe(1);
    });
  });

  describe('clearStats', () => {
    test('should remove stats from AsyncStorage', async () => {
      await StorageService.clearStats();
      expect(AsyncStorage.removeItem).toHaveBeenCalledWith('@quizbuddy:stats');
    });
  });
});
