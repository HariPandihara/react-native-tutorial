import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import StylingScreen from './src/screens/StylingScreen'
// import StylingScreen from './screens/StylingScreen';

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <StylingScreen />
    </SafeAreaView>
  );
};

export default App;