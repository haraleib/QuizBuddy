import React, { useEffect } from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import * as Notifications from 'expo-notifications';
import { Provider as PaperProvider, DefaultTheme } from 'react-native-paper';
import { useFonts, Roboto_400Regular, Roboto_700Bold } from '@expo-google-fonts/roboto';
import { AppNavigator } from './src/navigation/AppNavigator';
import { NotificationService } from './src/services/notifications';
import { StorageService } from './src/services/storage';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#1565C0',
    accent: '#26A69A',
    background: '#F5F7FA',
    surface: '#FFFFFF',
    text: '#212121',
    onSurface: '#212121',
    placeholder: '#90A4AE',
  },
  fonts: {
    ...DefaultTheme.fonts,
    regular: {
      fontFamily: 'Roboto_400Regular',
      fontWeight: 'normal' as const,
    },
    medium: {
      fontFamily: 'Roboto_700Bold',
      fontWeight: 'bold' as const,
    },
    light: {
      fontFamily: 'Roboto_400Regular',
      fontWeight: 'normal' as const,
    },
    thin: {
      fontFamily: 'Roboto_400Regular',
      fontWeight: 'normal' as const,
    },
  },
};

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowAlert: true, shouldPlaySound: true, shouldSetBadge: false }),
});

const App = () => {
  const [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_700Bold,
  });

  useEffect(() => {
    (async () => {
      try {
        await NotificationService.requestPermissions();
        const settings = await StorageService.getSettings();
        await NotificationService.scheduleReminders(settings.reminderTimes, settings.language);
      } catch {
        // Notifications may not be available (e.g. web); app continues normally
      }
    })();
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <PaperProvider theme={theme}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F7FA" />
      <SafeAreaView style={styles.container}>
        <AppNavigator />
      </SafeAreaView>
    </PaperProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
});

export default App;
