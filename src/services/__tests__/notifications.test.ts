import { NotificationService } from '../notifications';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

jest.mock('expo-notifications');
jest.mock('react-native', () => ({
  Platform: {
    OS: 'ios',
  },
}));

describe('NotificationService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (Platform.OS as any) = 'ios';
  });

  describe('requestPermissions', () => {
    test('should request permissions on mobile platforms', async () => {
      (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue({ status: 'denied' });
      (Notifications.requestPermissionsAsync as jest.Mock).mockResolvedValue({ status: 'granted' });

      const result = await NotificationService.requestPermissions();

      expect(result).toBe(true);
      expect(Notifications.requestPermissionsAsync).toHaveBeenCalled();
    });

    test('should return true if permissions already granted', async () => {
      (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue({ status: 'granted' });

      const result = await NotificationService.requestPermissions();
      expect(result).toBe(true);
    });
  });

  describe('scheduleReminders', () => {
    test('should schedule notifications at specified times', async () => {
      await NotificationService.scheduleReminders(['09:00', '13:00', '18:00'], 'de');

      expect(Notifications.cancelAllScheduledNotificationsAsync).toHaveBeenCalled();
      expect(Notifications.scheduleNotificationAsync).toHaveBeenCalledTimes(3);
    });

    test('should parse time strings correctly', async () => {
      await NotificationService.scheduleReminders(['09:00'], 'de');

      const call = (Notifications.scheduleNotificationAsync as jest.Mock).mock.calls[0][0];
      expect(call.trigger.hour).toBe(9);
      expect(call.trigger.minute).toBe(0);
      expect(call.trigger.repeats).toBe(true);
    });

    test('should use German notification content for de language', async () => {
      await NotificationService.scheduleReminders(['09:00'], 'de');

      const call = (Notifications.scheduleNotificationAsync as jest.Mock).mock.calls[0][0];
      expect(call.content.title).toBe('QuizBuddy');
      expect(call.content.body).toContain('Frage');
    });

    test('should use English notification content for en language', async () => {
      await NotificationService.scheduleReminders(['09:00'], 'en');

      const call = (Notifications.scheduleNotificationAsync as jest.Mock).mock.calls[0][0];
      expect(call.content.title).toBe('QuizBuddy');
      expect(call.content.body).toContain('question');
    });

    test('should skip invalid time formats', async () => {
      await NotificationService.scheduleReminders(['09:00', 'invalid', '25:00', '13:00'], 'de');

      // Only 09:00 and 13:00 are valid
      expect(Notifications.scheduleNotificationAsync).toHaveBeenCalledTimes(2);
    });

    test('should be safe on web platform', async () => {
      (Platform.OS as any) = 'web';

      await NotificationService.scheduleReminders(['09:00'], 'de');
      expect(Notifications.scheduleNotificationAsync).not.toHaveBeenCalled();
    });
  });
});
