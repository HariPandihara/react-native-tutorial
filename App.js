import React, { useState } from 'react';
import { View, Text, ScrollView, Button } from 'react-native';
import SimpleCounter from './src/components/SimpleCounter';
import SimpleTimer from './src/components/SimpleTimer';
import UserGreeting from './src//components/UserGreeting';

const App = () => {
  const [showExamples, setShowExamples] = useState({
    counter: false,
    timer: false,
    greeting: false
  });

  const toggleExample = (example) => {
    setShowExamples(prev => ({
      ...prev,
      [example]: !prev[example]
    }));
  };

  return (
    <ScrollView style={{ flex: 1, padding: 20, backgroundColor: '#f5f5f5' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 }}>
        React Native Lifecycle Demo
      </Text>

      {/* Lifecycle Explanation */}
      <View style={{ backgroundColor: 'white', padding: 15, borderRadius: 10, marginBottom: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: 'blue' }}>
          What are Lifecycle Methods?
        </Text>
        <Text>1. <Text style={{ fontWeight: 'bold' }}>Mount</Text> - When component is created</Text>
        <Text>2. <Text style={{ fontWeight: 'bold' }}>Update</Text> - When component changes</Text>
        <Text>3. <Text style={{ fontWeight: 'bold' }}>Unmount</Text> - When component is removed</Text>
        <Text style={{ marginTop: 10, fontStyle: 'italic' }}>
          Check console logs to see lifecycle in action!
        </Text>
      </View>

      {/* Toggle Buttons */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 }}>
        <Button 
          title={showExamples.counter ? "Hide Counter" : "Show Counter"} 
          onPress={() => toggleExample('counter')} 
        />
        <Button 
          title={showExamples.timer ? "Hide Timer" : "Show Timer"} 
          onPress={() => toggleExample('timer')} 
        />
        <Button 
          title={showExamples.greeting ? "Hide Greeting" : "Show Greeting"} 
          onPress={() => toggleExample('greeting')} 
        />
      </View>

      {/* Demo Components */}
      {showExamples.counter && <SimpleCounter/>}
      {showExamples.timer && <SimpleTimer />}
      {showExamples.greeting && <UserGreeting />}

      {/* When all are hidden */}
      {!showExamples.counter && !showExamples.timer && !showExamples.greeting && (
        <View style={{ alignItems: 'center', padding: 40 }}>
          <Text style={{ fontSize: 16, color: 'gray' }}>
            All components are hidden. Click buttons above to show them!
          </Text>
          <Text style={{ fontSize: 12, color: 'gray', marginTop: 10 }}>
            When you show/hide components, you'll see mount/unmount in console.
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

export default App;