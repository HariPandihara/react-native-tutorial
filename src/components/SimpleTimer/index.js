import React, { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';

/**
 * SIMPLE TIMER - Shows why cleanup is important
 * Without cleanup, timer keeps running even when component is gone!
 */
const SimpleTimer = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // Timer lifecycle
  useEffect(() => {
    console.log('Timer effect running. Timer active:', isRunning);
    
    let timer;
    
    if (isRunning) {
      // Start timer
      timer = setInterval(() => {
        setSeconds(prev => prev + 1);
        console.log('Timer tick:', seconds + 1);
      }, 1000);
    }

    // CLEANUP - Very Important!
    return () => {
      console.log('Cleaning up timer...');
      if (timer) {
        clearInterval(timer); // Stop the timer
      }
    };
  }, [isRunning]); // Restart effect when isRunning changes

  const startTimer = () => {
    setIsRunning(true);
  };

  const stopTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setSeconds(0);
    setIsRunning(false);
  };

  return (
    <View style={{ alignItems: 'center', padding: 20, backgroundColor: 'white', margin: 10, borderRadius: 10 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>
        ⏰ {seconds}s
      </Text>
      
      <Text style={{ color: isRunning ? 'green' : 'red', marginVertical: 10 }}>
        {isRunning ? 'Timer Running...' : 'Timer Stopped'}
      </Text>

      <View style={{ flexDirection: 'row' }}>
        <Button title="Start" onPress={startTimer} disabled={isRunning} />
        <View style={{ width: 10 }} />
        <Button title="Stop" onPress={stopTimer} disabled={!isRunning} color="red" />
        <View style={{ width: 10 }} />
        <Button title="Reset" onPress={resetTimer} color="orange" />
      </View>

      {/* Simple explanation */}
      <View style={{ marginTop: 20, padding: 10, backgroundColor: '#fff3cd', borderRadius: 5 }}>
        <Text style={{ fontWeight: 'bold' }}>Why Cleanup?</Text>
        <Text>Without cleanup, timer keeps running</Text>
        <Text>even if you go to another screen!</Text>
        <Text>This causes memory leaks and errors.</Text>
      </View>
    </View>
  );
};

export default SimpleTimer;