import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
// import ComponentsScreen from './screens/ComponentsScreen';
import ComponentsScreen from './src/screens/ ComponentsScreen';

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <ComponentsScreen />
    </SafeAreaView>
  );
};

export default App;