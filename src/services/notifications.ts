import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

const NOTIFICATION_CONTENT = {
  de: {
    title: 'QuizBuddy',
    body: 'Zeit für deine Frage! Teste dein Wissen!',
  },
  en: {
    title: 'QuizBuddy',
    body: 'Time for your question! Test your knowledge!',
  },
};

export const NotificationService = {
  requestPermissions: async () => {
    if (Platform.OS === 'web') return true;

    const { status } = await Notifications.getPermissionsAsync();
    if (status !== 'granted') {
      const result = await Notifications.requestPermissionsAsync();
      return result.status === 'granted';
    }
    return true;
  },

  scheduleReminders: async (times: string[], language: 'de' | 'en' = 'de') => {
    if (Platform.OS === 'web') return;
    await Notifications.cancelAllScheduledNotificationsAsync();

    const content = NOTIFICATION_CONTENT[language] || NOTIFICATION_CONTENT.de;

    for (const time of times) {
      const [hourStr, minuteStr] = time.split(':');
      const hour = Number(hourStr);
      const minute = Number(minuteStr);

      if (isNaN(hour) || isNaN(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) {
        continue; // Skip invalid times
      }

      await Notifications.scheduleNotificationAsync({
        content: {
          title: content.title,
          body: content.body,
          sound: true,
        },
        trigger: {
          hour,
          minute,
          repeats: true,
        },
      });
    }
  },
};
