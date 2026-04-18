import React, { useEffect } from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import * as Notifications from 'expo-notifications';
import {
  PaperProvider,
  MD3LightTheme,
} from 'react-native-paper';
import { useFonts, Roboto_400Regular, Roboto_700Bold } from '@expo-google-fonts/roboto';
import { AppNavigator } from './src/navigation/AppNavigator';
import { NotificationService } from './src/services/notifications';
import { StorageService } from './src/services/storage';

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#1565C0',
    onPrimary: '#FFFFFF',
    primaryContainer: '#D1E4FF',
    onPrimaryContainer: '#001D36',
    secondary: '#26A69A',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#B2DFDB',
    onSecondaryContainer: '#00332E',
    background: '#F5F7FA',
    onBackground: '#1A1C1E',
    surface: '#FFFFFF',
    onSurface: '#1A1C1E',
    surfaceVariant: '#E0E3E8',
    onSurfaceVariant: '#44474E',
    outline: '#74777F',
    error: '#C62828',
    onError: '#FFFFFF',
    errorContainer: '#FFEBEE',
    onErrorContainer: '#410002',
  },
};

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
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
