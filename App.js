import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
// import PropsExampleScreen from '../screens/PropsExampleScreen';
import PropsExampleScreen from '../react-native-tutorial/src/screens/PropsExampleScreen'

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <PropsExampleScreen />
    </SafeAreaView>
  );
};

export default App;