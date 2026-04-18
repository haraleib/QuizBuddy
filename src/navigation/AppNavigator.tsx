import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import { HomeScreen } from '../screens/HomeScreen';
import { PracticeScreen } from '../screens/PracticeScreen';
import { SummaryScreen } from '../screens/SummaryScreen';
import { SettingsScreen } from '../screens/SettingsScreen';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { StorageService } from '../services/storage';

const Tab = createBottomTabNavigator();

export const AppNavigator = () => {
  const [onboardingDone, setOnboardingDone] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const status = await StorageService.getOnboardingStatus();
      setOnboardingDone(status.completed);
    })();
  }, []);

  if (onboardingDone === null) return null;

  if (!onboardingDone) {
    return <OnboardingScreen onComplete={() => setOnboardingDone(true)} />;
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#1565C0',
          tabBarInactiveTintColor: '#90A4AE',
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#E0E0E0',
            paddingBottom: 4,
            height: 56,
          },
          tabBarIcon: ({ color, size }) => {
            const icons: Record<string, React.ComponentProps<typeof Feather>['name']> = {
              Home: 'home',
              Practice: 'repeat',
              Summary: 'bar-chart-2',
              Settings: 'settings',
            };
            return <Feather name={icons[route.name]} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Quiz' }} />
        <Tab.Screen name="Practice" component={PracticeScreen} options={{ title: 'Üben' }} />
        <Tab.Screen name="Summary" component={SummaryScreen} options={{ title: 'Statistiken' }} />
        <Tab.Screen name="Settings" component={SettingsScreen} options={{ title: 'Einstellungen' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};
