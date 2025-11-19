import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import BeginnerTutorialScreen from './src/screens/BeginnerTutorialScreen';
// import BeginnerTutorialScreen from './screens/BeginnerTutorialScreen';

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <BeginnerTutorialScreen />
    </SafeAreaView>
  );
};

export default App;