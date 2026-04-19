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
          tabBarInactiveTintColor: '#9CA3AF',
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopColor: '#F0F0F0',
            borderTopWidth: 1,
            height: 60,
            paddingBottom: 8,
            paddingTop: 6,
            elevation: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
            letterSpacing: 0.2,
          },
          tabBarIcon: ({ color, size }) => {
            const icons: Record<string, React.ComponentProps<typeof Feather>['name']> = {
              Home: 'home',
              Practice: 'repeat',
              Summary: 'bar-chart-2',
              Settings: 'settings',
            };
            return <Feather name={icons[route.name]} size={size - 2} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Quiz' }} />
        <Tab.Screen name="Practice" component={PracticeScreen} options={{ title: 'Üben' }} />
        <Tab.Screen name="Summary" component={SummaryScreen} options={{ title: 'Statistik' }} />
        <Tab.Screen name="Settings" component={SettingsScreen} options={{ title: 'Einstellungen' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};
