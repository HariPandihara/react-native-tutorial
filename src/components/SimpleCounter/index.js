import React, { useState, useEffect } from 'react';
import { View, Text, Button, Alert } from 'react-native';

/**
 * SIMPLE COUNTER WITH LIFECYCLE
 * Three main lifecycle stages:
 * 1. Mount - When component appears on screen
 * 2. Update - When component changes
 * 3. Unmount - When component disappears from screen
 */
const SimpleCounter = () => {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');

  // ================================
  // 1. MOUNT - Runs ONCE when component is born
  // ================================
  useEffect(() => {
    console.log('🎉 Component BORN (Mounted)');
    setMessage('Welcome! Counter is ready.');
    Alert.alert('Info', 'Component just mounted!');
    
    // This runs when component dies (unmounts)
    return () => {
      console.log('💀 Component DIED (Unmounted)');
      Alert.alert('Info', 'Component unmounted!');
    };
  }, []); // Empty [] means run only once

  // ================================
  // 2. UPDATE - Runs when count changes
  // ================================
  useEffect(() => {
    console.log('🔄 Count changed to:', count);
    
    if (count > 0) {
      setMessage(`You clicked ${count} times`);
    }
    
    if (count === 5) {
      Alert.alert('Congratulations!', 'You reached 5 clicks! 🎊');
    }
  }, [count]); // Runs when count changes

  const increment = () => {
    setCount(count + 1);
  };

  const reset = () => {
    setCount(0);
    setMessage('Counter reset!');
  };

  return (
    <View style={{ alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 30, fontWeight: 'bold', color: 'blue' }}>
        {count}
      </Text>
      
      <Text style={{ fontSize: 16, color: 'green', marginVertical: 10 }}>
        {message}
      </Text>

      <View style={{ flexDirection: 'row', marginTop: 20 }}>
        <Button title="Click Me (+1)" onPress={increment} />
        <View style={{ width: 10 }} />
        <Button title="Reset" onPress={reset} color="red" />
      </View>

      {/* Simple explanation for students */}
      <View style={{ marginTop: 30, padding: 15, backgroundColor: '#f0f0f0', borderRadius: 10 }}>
        <Text style={{ fontWeight: 'bold' }}>Lifecycle Summary:</Text>
        <Text>• Mount: Run once when created</Text>
        <Text>• Update: Run when state changes</Text>
        <Text>• Unmount: Cleanup when removed</Text>
      </View>
    </View>
  );
};

export default SimpleCounter;