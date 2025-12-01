import { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SignUpScreen from './app/signup';
import SelectKindergartenScreen from './app/select-kindergarten';
import MyChildScreen from './app/my-child';
import RegistrationScreen from './app/registration';
import PreviousRegistrationsScreen from './app/previous-registrations';
import CalendarScreen from './app/calendar';
import { Screen } from './shared/types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('signup');
  const [userName, setUserName] = useState('');
  const [selectedKindergartens, setSelectedKindergartens] = useState<string[]>([]);

  const handleSignUp = (name: string) => {
    setUserName(name);
    setCurrentScreen('selectKindergarten');
  };

  const handleKindergartenSelect = (kindergartens: string[]) => {
    setSelectedKindergartens(kindergartens);
    setCurrentScreen('myChild');
  };

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1 }}>
        {currentScreen === 'signup' && <SignUpScreen onSignUp={handleSignUp} />}
        {currentScreen === 'selectKindergarten' && (
          <SelectKindergartenScreen
            userName={userName}
            onConfirm={handleKindergartenSelect}
          />
        )}
        {currentScreen === 'myChild' && (
          <MyChildScreen onNavigate={handleNavigate} />
        )}
        {currentScreen === 'registration' && (
          <RegistrationScreen onNavigate={handleNavigate} />
        )}
        {currentScreen === 'previousRegistrations' && (
          <PreviousRegistrationsScreen onNavigate={handleNavigate} />
        )}
        {currentScreen === 'calendar' && (
          <CalendarScreen onNavigate={handleNavigate} />
        )}
      </View>
    </SafeAreaProvider>
  );
}
