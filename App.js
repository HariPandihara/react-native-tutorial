import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import EventHandlingScreen from './src/screens/EventHandlingScreen';

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <EventHandlingScreen />
    </SafeAreaView>
  );
};

export default App;